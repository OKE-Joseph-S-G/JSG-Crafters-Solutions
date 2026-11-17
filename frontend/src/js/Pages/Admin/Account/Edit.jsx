import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function AccountEdit({ account }) {
    const profileForm = useForm({
        name: account.name || '',
        email: account.email || '',
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    function submitProfile(event) {
        event.preventDefault();
        profileForm.put('/admin/compte/identite', { preserveScroll: true });
    }

    function submitPassword(event) {
        event.preventDefault();
        passwordForm.put('/admin/compte/mot-de-passe', {
            preserveScroll: true,
            onFinish: () => passwordForm.reset('current_password', 'password', 'password_confirmation'),
        });
    }

    return (
        <AdminLayout
            title="Mon compte"
            subtitle="Gérez l’accès à votre espace d’administration."
        >
            <div className="accountGrid">
                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Identité</h2>
                            <p>
                                Utilisez une adresse e-mail réelle : c’est elle qui recevra le lien de réinitialisation
                                du mot de passe.
                            </p>
                        </div>
                    </header>

                    <form className="adminForm" onSubmit={submitProfile} noValidate>
                        <div className="formGrid">
                            <label className="field">
                                <span className="field__label">Nom</span>
                                <input
                                    type="text"
                                    value={profileForm.data.name}
                                    onChange={(event) => profileForm.setData('name', event.target.value)}
                                    autoComplete="name"
                                    required
                                />
                                {profileForm.errors.name ? (
                                    <span className="fieldError">{profileForm.errors.name}</span>
                                ) : null}
                            </label>
                            <label className="field">
                                <span className="field__label">Adresse e-mail de connexion</span>
                                <input
                                    type="email"
                                    value={profileForm.data.email}
                                    onChange={(event) => profileForm.setData('email', event.target.value)}
                                    autoComplete="email"
                                    required
                                />
                                {profileForm.errors.email ? (
                                    <span className="fieldError">{profileForm.errors.email}</span>
                                ) : null}
                            </label>
                        </div>

                        <div className="adminForm__footer">
                            <p className="field__hint">Cette adresse sert aussi d’identifiant de connexion.</p>
                            <button type="submit" className="btn btn--ghost" disabled={profileForm.processing}>
                                {profileForm.processing ? (
                                    <>
                                        <i className="ti ti-loader-2 spin" aria-hidden="true" /> Enregistrement…
                                    </>
                                ) : (
                                    <>
                                        <i className="ti ti-device-floppy" aria-hidden="true" /> Enregistrer
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </section>

                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Changer le mot de passe</h2>
                            <p>Utilisez au moins 8 caractères et évitez un mot de passe déjà utilisé ailleurs.</p>
                        </div>
                    </header>

                    <form className="adminForm" onSubmit={submitPassword} noValidate>
                        <div className="formGrid">
                            <label className="field field--full">
                                <span className="field__label">Mot de passe actuel *</span>
                                <input
                                    type="password"
                                    value={passwordForm.data.current_password}
                                    onChange={(event) => passwordForm.setData('current_password', event.target.value)}
                                    autoComplete="current-password"
                                    required
                                />
                                {passwordForm.errors.current_password ? (
                                    <span className="fieldError">{passwordForm.errors.current_password}</span>
                                ) : null}
                            </label>

                            <label className="field">
                                <span className="field__label">Nouveau mot de passe *</span>
                                <input
                                    type="password"
                                    value={passwordForm.data.password}
                                    onChange={(event) => passwordForm.setData('password', event.target.value)}
                                    autoComplete="new-password"
                                    required
                                />
                                {passwordForm.errors.password ? (
                                    <span className="fieldError">{passwordForm.errors.password}</span>
                                ) : null}
                            </label>

                            <label className="field">
                                <span className="field__label">Confirmer le nouveau mot de passe *</span>
                                <input
                                    type="password"
                                    value={passwordForm.data.password_confirmation}
                                    onChange={(event) =>
                                        passwordForm.setData('password_confirmation', event.target.value)
                                    }
                                    autoComplete="new-password"
                                    required
                                />
                            </label>
                        </div>

                        <div className="adminForm__footer">
                            <p className="field__hint">
                                Vous resterez connecté sur cet appareil après la modification.
                            </p>
                            <button type="submit" className="btn btn--primary" disabled={passwordForm.processing}>
                                {passwordForm.processing ? (
                                    <>
                                        <i className="ti ti-loader-2 spin" aria-hidden="true" /> Enregistrement…
                                    </>
                                ) : (
                                    <>
                                        <i className="ti ti-device-floppy" aria-hidden="true" /> Mettre à jour
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </section>
            </div>
        </AdminLayout>
    );
}
