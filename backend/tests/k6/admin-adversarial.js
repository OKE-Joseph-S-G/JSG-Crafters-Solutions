import http from 'k6/http';
import { check, group } from 'k6';

const BASE = __ENV.BASE_URL || 'https://josephsgoke.alwaysdata.net';
const FORM = {
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'text/html,application/xhtml+xml',
    },
    redirects: 0,
};

function csrfToken(response) {
    const match = response.body.match(/<meta name="csrf-token" content="([^"]+)"/);
    return match ? match[1] : '';
}

function loginPage(extraHeaders = {}) {
    return http.get(`${BASE}/connexion`, { headers: extraHeaders });
}

function attemptLogin(email, password, token, extraHeaders = {}) {
    const payload =
        `email=${encodeURIComponent(email)}` +
        `&password=${encodeURIComponent(password)}` +
        `&_token=${encodeURIComponent(token)}`;

    return http.post(`${BASE}/connexion`, payload, {
        headers: { ...FORM.headers, ...extraHeaders },
        redirects: 0,
    });
}

function wentToAdmin(response) {
    return (response.headers.Location || '').includes('/admin');
}

export const options = {
    scenarios: {
        attacker: {
            executor: 'per-vu-iterations',
            vus: 1,
            iterations: 1,
        },
    },
    thresholds: {
        checks: ['rate>0.95'],
    },
};

export default function () {
    group('01 — reconnaissance et fichiers sensibles', () => {
        for (const path of ['/admin', '/admin/projects', '/admin/settings', '/admin/quotes']) {
            const r = http.get(`${BASE}${path}`, { redirects: 0 });
            check(r, {
                [`${path} : invité redirigé, jamais 200`]: (x) =>
                    x.status === 302 && (x.headers.Location || '').includes('/connexion'),
            });
        }

        for (const path of ['/.env', '/storage', '/../.env', '/server.php', '/composer.json']) {
            const r = http.get(`${BASE}${path}`, { redirects: 0 });
            check(r, {
                [`${path} : pas de fuite (pas 200 avec contenu sensible)`]: (x) =>
                    x.status !== 200 || !x.body.includes('APP_KEY'),
            });
        }
    });

    group('02 — usurpation de session / cookie forgé', () => {
        const variants = [
            'laravel_session=forged; XSRF-TOKEN=forged',
            'laravel_session=../../etc/passwd',
            'remember_web_59ba36addc2b2f9401580f014c7f58ea4e30989d=forged',
        ];

        variants.forEach((cookie, index) => {
            const r = http.get(`${BASE}/admin`, { headers: { Cookie: cookie }, redirects: 0 });
            check(r, {
                [`cookie forgé #${index + 1} : pas d'accès admin`]: (x) =>
                    x.status !== 200 || !x.body.includes('Tableau de bord'),
            });
        });
    });

    const token = csrfToken(loginPage());

    group('03 — injection SQL / XSS sur /connexion', () => {
        const payloads = [
            ["' OR 1=1 -- ", "' OR 1=1 -- "],
            ['admin@jsgcrafters.test\' UNION SELECT 1,2,3 -- ', 'x'],
            ['<script>alert(1)</script>', '<script>alert(1)</script>'],
        ];

        payloads.forEach(([email, password], index) => {
            const r = attemptLogin(email, password, token);
            check(r, {
                [`payload #${index + 1} : pas de 500`]: (x) => x.status < 500,
                [`payload #${index + 1} : pas de connexion`]: (x) => !wentToAdmin(x),
                [`payload #${index + 1} : script non réfléchi`]: (x) => !x.body.includes('<script>alert(1)</script>'),
            });
        });
    });

    group('04 — identifiants par défaut', () => {
        const combos = [
            ['admin@jsgcrafters.test', 'admin'],
            ['admin', 'password'],
        ];

        combos.forEach(([email, password], index) => {
            const r = attemptLogin(email, password, token);
            check(r, {
                [`combo #${index + 1} : aucune élévation`]: (x) => !wentToAdmin(x) && x.status < 500,
            });
        });
    });

    group('05 — force brute et limitation', () => {
        const statuses = [];
        let successes = 0;

        for (let i = 0; i < 7; i++) {
            const r = attemptLogin('admin@jsgcrafters.test', `MotDePasseHasard${i}!`, token);
            statuses.push(r.status);
            if (wentToAdmin(r)) {
                successes += 1;
            }
        }

        check(null, {
            'force brute : verrouillage 429 déclenché': () => statuses.includes(429),
            'force brute : aucune connexion réussie': () => successes === 0,
        });
    });

    group('06 — contournement CSRF', () => {
        const noToken = http.post(`${BASE}/devis`, 'name=attaquant&message=test', FORM);
        check(noToken, {
            'POST /devis sans jeton : rejeté (419 ou 429)': (r) => r.status === 419 || r.status === 429,
        });

        const badToken = http.post(
            `${BASE}/devis`,
            'name=attaquant&message=test&_token=jeton-invalide',
            FORM,
        );
        check(badToken, {
            'POST /devis avec faux jeton : rejeté (419 ou 429)': (r) => r.status === 419 || r.status === 429,
        });
    });

    group('07 — usurpation d’IP (X-Forwarded-For)', () => {
        const statuses = [];
        let successes = 0;

        for (let i = 0; i < 6; i++) {
            const r = attemptLogin('admin@jsgcrafters.test', 'MotDePasseHasard!', token, {
                'X-Forwarded-For': `203.0.113.${i + 1}`,
            });
            statuses.push(r.status);
            if (wentToAdmin(r)) {
                successes += 1;
            }
        }

        check(null, {
            'X-Forwarded-For spoofé : pas de contournement': () => successes === 0,
            'X-Forwarded-For spoofé : limitation toujours active': () => statuses.includes(429),
        });
    });

    group('08 — en-têtes de sécurité sur toutes les réponses', () => {
        const targets = [
            { path: '/', method: 'GET' },
            { path: '/connexion', method: 'GET' },
            { path: '/admin', method: 'GET' },
            { path: '/devis', method: 'POST' },
        ];

        targets.forEach(({ path, method }) => {
            const r = http.request(method, `${BASE}${path}`, method === 'POST' ? 'x=1' : null, FORM);
            check(r, {
                [`${path} : nosniff présent`]: (x) => x.headers['X-Content-Type-Options'] === 'nosniff',
                [`${path} : X-Frame-Options présent`]: (x) => x.headers['X-Frame-Options'] === 'SAMEORIGIN',
                [`${path} : CSP/HSTS présents`]: (x) =>
                    Boolean(x.headers['Content-Security-Policy']) &&
                    Boolean(x.headers['Strict-Transport-Security']),
            });
        });
    });
}
