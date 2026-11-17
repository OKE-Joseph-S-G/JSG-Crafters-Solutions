import { Head, Link, useForm } from '@inertiajs/react';
import FlashMessages from '../../Components/FlashMessages';

export default function Login() {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event) {
        event.preventDefault();
        form.post('/connexion', {
            onFinish: () => form.reset('password'),
        });
    }

    return (
        <>
            <Head title="Connexion administrateur">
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

                    <h1>Connexion</h1>
                    <p className="authCard__lead">
                        Cet espace est réservé à l’administrateur du portfolio. Les tentatives sont limitées pour
                        protéger le compte.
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

                        <label className="field">
                            <span className="field__label">Mot de passe</span>
                            <input
                                type="password"
                                value={form.data.password}
                                onChange={(event) => form.setData('password', event.target.value)}
                                autoComplete="current-password"
                                required
                            />
                            {form.errors.password ? (
                                <span className="fieldError">{form.errors.password}</span>
                            ) : null}
                        </label>

                        <div className="authForm__aside">
                            <Link href="/mot-de-passe-oublie" className="authCard__inlineLink">
                                Mot de passe oublié ?
                            </Link>
                        </div>

                        <label className="consent">
                            <input
                                type="checkbox"
                                checked={form.data.remember}
                                onChange={(event) => form.setData('remember', event.target.checked)}
                            />
                            <span>Rester connecté sur cet appareil</span>
                        </label>

                        <button type="submit" className="btn btn--primary authForm__submit" disabled={form.processing}>
                            {form.processing ? (
                                <>
                                    <i className="ti ti-loader-2 spin" aria-hidden="true" /> Connexion…
                                </>
                            ) : (
                                <>
                                    Se connecter <i className="ti ti-arrow-right" aria-hidden="true" />
                                </>
                            )}
                        </button>
                    </form>

                    <Link href="/" className="authCard__back">
                        <i className="ti ti-arrow-left" aria-hidden="true" /> Retour au portfolio
                    </Link>
                </div>

                <FlashMessages />
            </div>
        </>
    );
}
