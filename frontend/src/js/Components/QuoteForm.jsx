import { useForm, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { countries, countryByCode, DEFAULT_COUNTRY } from '../lib/countries';
import { useT } from '../lib/i18n';

const budgets = [
    { value: '', label: 'Budget non défini' },
    { value: '100000', label: 'Moins de 150 000 FCFA' },
    { value: '150000', label: '150 000 – 300 000 FCFA' },
    { value: '400000', label: '300 000 – 600 000 FCFA' },
    { value: '800000', label: '600 000 – 1 000 000 FCFA' },
    { value: '1500000', label: '1 000 000 – 2 000 000 FCFA' },
    { value: '3000000', label: 'Plus de 2 000 000 FCFA' },
    { value: 'other', label: 'Autre montant (je précise)' },
];

export default function QuoteForm({ services }) {
    const [startedAt] = useState(() => Math.floor(Date.now() / 1000));
    const [succeeded, setSucceeded] = useState(false);
    const [shake, setShake] = useState(false);
    const [budgetChoice, setBudgetChoice] = useState('');
    const t = useT();

    const serviceOptions = useMemo(() => {
        const names = (services || []).map((service) => service.name);
        return [...names, 'Autre / Je ne sais pas encore'];
    }, [services]);

    const form = useForm({
        name: '',
        phone: countryByCode(DEFAULT_COUNTRY).dial + ' ',
        country: DEFAULT_COUNTRY,
        email: '',
        service: serviceOptions[0] || 'Site vitrine',
        budget: '',
        message: '',
        consent: false,
        website: '',
        started_at: startedAt,
        locale: usePage().props.locale,
    });

    function changeCountry(code) {
        const next = countryByCode(code);
        const current = countryByCode(form.data.country);
        let local = form.data.phone.trim();

        if (local.startsWith(current.dial)) {
            local = local.slice(current.dial.length).trim();
        }

        form.setData('country', code);
        form.setData('phone', `${next.dial} ${local}`.trim());
    }

    function submit(event) {
        event.preventDefault();
        form.post('/devis', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset('name', 'phone', 'email', 'budget', 'message', 'consent');
                form.setData('country', DEFAULT_COUNTRY);
                form.setData('phone', countryByCode(DEFAULT_COUNTRY).dial + ' ');
                setBudgetChoice('');
                setSucceeded(true);
            },
            onError: () => {
                setShake(false);
                window.requestAnimationFrame(() => setShake(true));
                window.setTimeout(() => setShake(false), 520);
            },
        });
    }

    const error = (field) => (form.errors[field] ? <span className="fieldError">{form.errors[field]}</span> : null);

    if (succeeded) {
        return (
            <div className="formSuccess" role="status" aria-live="polite">
                <svg className="formSuccess__icon" viewBox="0 0 52 52" aria-hidden="true">
                    <circle className="formSuccess__circle" cx="26" cy="26" r="23" fill="none" />
                    <path className="formSuccess__tick" fill="none" d="M15 27l8 8 15-17" />
                </svg>
                <h3>{t('Demande envoyée.')}</h3>
                <p>
                    {t('Votre demande est bien enregistrée. Je vous réponds sous 24 h ouvrées avec une première lecture de votre besoin.')}
                </p>
                <button
                    type="button"
                    className="btn btn--ghost btn--small"
                    onClick={() => setSucceeded(false)}
                >
                    {t('Envoyer une autre demande')}
                </button>
            </div>
        );
    }

    return (
        <form className={`quoteForm ${shake ? 'is-shaking' : ''}`} onSubmit={submit} noValidate>
            <div className="quoteForm__grid">
                <label className="field">
                    <span className="field__label">{t('Nom complet *')}</span>
                    <input
                        type="text"
                        value={form.data.name}
                        onChange={(event) => form.setData('name', event.target.value)}
                        placeholder="Ex : Jean Kossi"
                        autoComplete="name"
                        pattern="[A-Za-zÀ-ÖØ-öø-ÿ'’\- ]{2,}"
                        title="Lettres, espaces, tirets et apostrophes uniquement"
                        required
                    />
                    {error('name')}
                </label>

                <label className="field">
                    <span className="field__label">{t('Pays / indicatif *')}</span>
                    <select
                        value={form.data.country}
                        onChange={(event) => changeCountry(event.target.value)}
                        required
                    >
                        {countries.map((country) => (
                            <option key={country.code} value={country.code}>
                                {t(country.name)} ({country.dial})
                            </option>
                        ))}
                    </select>
                    <span className="field__hint">{t('L’indicatif est ajouté automatiquement au numéro.')}</span>
                    {error('country')}
                </label>

                <label className="field">
                    <span className="field__label">{t('Téléphone / WhatsApp *')}</span>
                    <input
                        type="tel"
                        value={form.data.phone}
                        onChange={(event) => form.setData('phone', event.target.value)}
                        placeholder={countryByCode(form.data.country).dial + ' 01 59 88 57 34'}
                        autoComplete="tel"
                        required
                    />
                    {error('phone')}
                </label>

                <label className="field">
                    <span className="field__label">{t('E-mail *')}</span>
                    <input
                        type="email"
                        value={form.data.email}
                        onChange={(event) => form.setData('email', event.target.value)}
                        placeholder="vous@exemple.com"
                        autoComplete="email"
                        required
                    />
                    {error('email')}
                </label>

                <label className="field">
                    <span className="field__label">{t('Service souhaité *')}</span>
                    <select
                        value={form.data.service}
                        onChange={(event) => form.setData('service', event.target.value)}
                        required
                    >
                        {serviceOptions.map((name) => (
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                    {error('service')}
                </label>

                <label className="field">
                    <span className="field__label">{t('Budget envisagé')}</span>
                    <select
                        value={budgetChoice}
                        onChange={(event) => {
                            const value = event.target.value;
                            setBudgetChoice(value);
                            form.setData('budget', value === 'other' ? '' : value);
                        }}
                    >
                        {budgets.map((budget) => (
                            <option key={budget.value} value={budget.value}>
                                {t(budget.label)}
                            </option>
                        ))}
                    </select>
                    {error('budget')}
                </label>

                {budgetChoice === 'other' ? (
                    <label className="field field--full">
                        <span className="field__label">{t('Votre budget en FCFA')}</span>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={form.data.budget}
                            onChange={(event) =>
                                form.setData('budget', event.target.value.replace(/[^\d]/g, ''))
                            }
                            placeholder="Ex : 250000"
                        />
                        <span className="field__hint">{t('Montant en FCFA, chiffres seulement.')}</span>
                        {error('budget')}
                    </label>
                ) : null}

                <label className="field field--full">
                    <span className="field__label">{t('Votre projet *')}</span>
                    <textarea
                        rows="5"
                        value={form.data.message}
                        onChange={(event) => form.setData('message', event.target.value)}
                        placeholder="Décrivez votre activité, votre besoin, vos délais…"
                        required
                    />
                    {error('message')}
                </label>
            </div>

            {/* Piège à robots : champ invisible pour les humains. */}
            <div className="honeypot" aria-hidden="true">
                <label>
                    Ne pas remplir
                    <input
                        type="text"
                        tabIndex="-1"
                        autoComplete="off"
                        value={form.data.website}
                        onChange={(event) => form.setData('website', event.target.value)}
                    />
                </label>
            </div>

            <label className="consent">
                <input
                    type="checkbox"
                    checked={form.data.consent}
                    onChange={(event) => form.setData('consent', event.target.checked)}
                />
                <span>
                    J’accepte que mes informations soient utilisées uniquement pour être recontacté au sujet de
                    cette demande.
                </span>
            </label>
            {error('consent')}

            <div className="quoteForm__footer">
                <button type="submit" className="btn btn--primary" disabled={form.processing}>
                    {form.processing ? (
                        <>
                            <i className="ti ti-loader-2 spin" aria-hidden="true" /> {t('Envoi…')}
                        </>
                    ) : (
                        <>
                            {t('Envoyer ma demande')} <i className="ti ti-send" aria-hidden="true" />
                        </>
                    )}
                </button>
                <p className="quoteForm__note">
                    {t('Réponse sous 24 à 48 h. Aucune donnée n’est revendue ni partagée.')}
                </p>
            </div>
        </form>
    );
}
