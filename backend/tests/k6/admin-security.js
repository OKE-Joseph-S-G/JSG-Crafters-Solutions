import http from 'k6/http';
import { check, group, sleep } from 'k6';

const BASE = __ENV.BASE_URL || 'http://jsg-crafters.test';
const EMAIL = __ENV.K6_ADMIN_EMAIL || '';
const PASSWORD = __ENV.K6_ADMIN_PASSWORD || '';

function csrfToken(response) {
    const match = response.body.match(/<meta name="csrf-token" content="([^"]+)"/);
    return match ? match[1] : '';
}

function formHeaders() {
    return {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'text/html,application/xhtml+xml',
        },
        redirects: 0,
    };
}

function buildScenarios() {
    const scenarios = {
        probes: {
            executor: 'constant-vus',
            exec: 'probes',
            vus: 2,
            duration: '8s',
        },
        admin_load: {
            executor: 'per-vu-iterations',
            exec: 'adminLoad',
            vus: 3,
            iterations: 1,
        },
    };

    if (__ENV.K6_SKIP_THROTTLE !== '1') {
        scenarios.throttle_probe = {
            executor: 'per-vu-iterations',
            exec: 'throttleProbe',
            vus: 1,
            iterations: 1,
            startTime: '25s',
        };
    }

    return scenarios;
}

export const options = {
    scenarios: buildScenarios(),
    thresholds: {
        checks: ['rate>0.95'],
        http_req_duration: ['p(95)<2500'],
    },
};

export function probes() {
    group('accès non authentifié', () => {
        for (const path of ['/admin', '/admin/projects', '/admin/settings', '/admin/quotes']) {
            const response = http.get(`${BASE}${path}`, { redirects: 0 });
            check(response, {
                [`${path} redirige vers la connexion`]: (r) =>
                    r.status === 302 && (r.headers.Location || '').includes('/connexion'),
            });
        }
    });

    group('en-têtes de sécurité', () => {
        const response = http.get(`${BASE}/`);
        check(response, {
            'X-Content-Type-Options: nosniff': (r) => r.headers['X-Content-Type-Options'] === 'nosniff',
            'X-Frame-Options: SAMEORIGIN': (r) => r.headers['X-Frame-Options'] === 'SAMEORIGIN',
            'Referrer-Policy renseigné': (r) => Boolean(r.headers['Referrer-Policy']),
            'Permissions-Policy renseigné': (r) => Boolean(r.headers['Permissions-Policy']),
        });
    });

    group('protection CSRF', () => {
        const response = http.post(`${BASE}/devis`, 'name=test&message=test', formHeaders());
        check(response, {
            'POST sans jeton CSRF rejeté (419)': (r) => r.status === 419,
        });
    });

    sleep(1);
}

export function adminLoad() {
    if (!EMAIL || !PASSWORD) {
        check(null, { 'identifiants de test fournis': () => false });
        return;
    }

    group('connexion administrateur', () => {
        const page = http.get(`${BASE}/connexion`);
        const token = csrfToken(page);
        const payload = `email=${encodeURIComponent(EMAIL)}&password=${encodeURIComponent(PASSWORD)}&_token=${encodeURIComponent(token)}`;
        const response = http.post(`${BASE}/connexion`, payload, formHeaders());

        check(response, {
            'connexion réussie et redirection vers /admin': (r) =>
                r.status === 302 && (r.headers.Location || '').includes('/admin'),
        });
    });

    group('pages administrateur en session', () => {
        for (let round = 0; round < 3; round++) {
            for (const path of ['/admin', '/admin/projects', '/admin/settings', '/admin/quotes', '/admin/journey']) {
                const response = http.get(`${BASE}${path}`, { redirects: 0 });
                check(response, {
                    [`${path} accessible (200)`]: (r) => r.status === 200,
                });
            }
        }
    });

    sleep(1);
}

export function throttleProbe() {
    group('limitation des tentatives de connexion', () => {
        const page = http.get(`${BASE}/connexion`);
        const token = csrfToken(page);
        const payload = `email=inconnu-${Date.now()}@example.test&password=mot-de-passe-inexistant&_token=${encodeURIComponent(token)}`;
        let statuses = [];

        for (let attempt = 0; attempt < 6; attempt++) {
            const response = http.post(`${BASE}/connexion`, payload, formHeaders());
            statuses.push(response.status);
        }

        check(null, {
            '6 tentatives échouées => 429': () => statuses.includes(429),
        });
    });
}
