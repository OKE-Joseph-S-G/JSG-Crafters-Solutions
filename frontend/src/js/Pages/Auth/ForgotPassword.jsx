import { Head, Link, useForm } from '@inertiajs/react';
import FlashMessages from '../../Components/FlashMessages';

export default function ForgotPassword() {
    const form = useForm({ email: '' });

    function submit(event) {
        event.preventDefault();
        form.post('/mot-de-passe-oublie', { preserveScroll: true });
    }

    return (
        <>
            <Head title="Mot de passe oublié">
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

                    <h1>Mot de passe oublié</h1>
                    <p className="authCard__lead">
                        Indiquez l’adresse e-mail du compte administrateur. Un lien de réinitialisation vous sera
                        envoyé, valable pendant une heure.
                    </p>

                    <form onSubmit={submit} className="authForm" noValidate>
                        <label className="field">
                            <span className="field__label">Adresse e-mail</span>
                            <input
                                type="email"
                                value={form.data.email}
                                onChange={(event) => form.setData('email', event.target.value)}
                                autoComplete="username"
                                autoFocus
                                required
                            />
                            {form.errors.email ? <span className="fieldError">{form.errors.email}</span> : null}
                        </label>

                        <button type="submit" className="btn btn--primary authForm__submit" disabled={form.processing}>
                            {form.processing ? (
                                <>
                                    <i className="ti ti-loader-2 spin" aria-hidden="true" /> Envoi…
                                </>
                            ) : (
                                <>
                                    Envoyer le lien <i className="ti ti-mail" aria-hidden="true" />
                                </>
                            )}
                        </button>
                    </form>

                    <Link href="/connexion" className="authCard__back">
                        <i className="ti ti-arrow-left" aria-hidden="true" /> Retour à la connexion
                    </Link>
                </div>

                <FlashMessages />
            </div>
        </>
    );
}
