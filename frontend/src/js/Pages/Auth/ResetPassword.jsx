import { Head, Link, useForm } from '@inertiajs/react';
import FlashMessages from '../../Components/FlashMessages';

export default function ResetPassword({ token, email }) {
    const form = useForm({
        token: token || '',
        email: email || '',
        password: '',
        password_confirmation: '',
    });

    function submit(event) {
        event.preventDefault();
        form.post('/reinitialiser-mot-de-passe', {
            onFinish: () => form.reset('password', 'password_confirmation'),
        });
    }

    return (
        <>
            <Head title="Nouveau mot de passe">
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <div className="authPage">
                <div className="grainOverlay" aria-hidden="true" />

                <div className="authCard">
                    <Link href="/" className="authCard__brand" aria-label="Retour au site">
                        <span className="brand__mark" aria-hidden="true">
                            <span>JSG</span>
                        </span>
                        <span>
                            <strong>JSG Crafters</strong>
                            <em>Espace d’administration</em>
                        </span>
                    </Link>

                    <h1>Nouveau mot de passe</h1>
                    <p className="authCard__lead">
                        Choisissez un mot de passe d’au moins 8 caractères, différent de l’ancien si possible.
                    </p>

                    <form onSubmit={submit} className="authForm" noValidate>
                        <label className="field">
                            <span className="field__label">Adresse e-mail</span>
                            <input
                                type="email"
                                value={form.data.email}
                                onChange={(event) => form.setData('email', event.target.value)}
                                autoComplete="username"
                                required
                            />
                            {form.errors.email ? <span className="fieldError">{form.errors.email}</span> : null}
                        </label>

                        <label className="field">
                            <span className="field__label">Nouveau mot de passe</span>
                            <input
                                type="password"
                                value={form.data.password}
                                onChange={(event) => form.setData('password', event.target.value)}
                                autoComplete="new-password"
                                autoFocus
                                required
                            />
                            {form.errors.password ? <span className="fieldError">{form.errors.password}</span> : null}
                        </label>

                        <label className="field">
                            <span className="field__label">Confirmer le mot de passe</span>
                            <input
                                type="password"
                                value={form.data.password_confirmation}
                                onChange={(event) => form.setData('password_confirmation', event.target.value)}
                                autoComplete="new-password"
                                required
                            />
                        </label>

                        <button type="submit" className="btn btn--primary authForm__submit" disabled={form.processing}>
                            {form.processing ? (
                                <>
                                    <i className="ti ti-loader-2 spin" aria-hidden="true" /> Mise à jour…
                                </>
                            ) : (
                                <>
                                    Enregistrer le mot de passe <i className="ti ti-check" aria-hidden="true" />
                                </>
                            )}
                        </button>
                    </form>

                    <Link href="/mot-de-passe-oublie" className="authCard__back">
                        <i className="ti ti-refresh" aria-hidden="true" /> Demander un nouveau lien
                    </Link>
                </div>

                <FlashMessages />
            </div>
        </>
    );
}
