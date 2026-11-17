import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function SettingsEdit({ settings }) {
    const form = useForm({
        brand_name: settings.brand_name || '',
        brand_tagline: settings.brand_tagline || '',
        creator_name: settings.creator_name || '',
        creator_title: settings.creator_title || '',
        company_status: settings.company_status || '',
        hero_eyebrow: settings.hero_eyebrow || '',
        hero_title: settings.hero_title || '',
        hero_lead: settings.hero_lead || '',
        about_title: settings.about_title || '',
        about_text: settings.about_text || '',
        about_image: null,
        about_image_url: settings.about_image || '',
        about_image_back: null,
        about_image_back_url: settings.about_image_back || '',
        email: settings.email || '',
        notification_email: settings.notification_email || '',
        phone: settings.phone || '',
        phone_alt: settings.phone_alt || '',
        whatsapp: settings.whatsapp || '',
        location: settings.location || '',
        github: settings.github || '',
        linkedin: settings.linkedin || '',
        facebook: settings.facebook || '',
        x: settings.x || '',
        cv_url: settings.cv_url || '',
        cv_file: null,
        booking_url: settings.booking_url || '',
        availability_text: settings.availability_text || '',
        seo_title: settings.seo_title || '',
        seo_description: settings.seo_description || '',
        footer_note: settings.footer_note || '',
    });

    function submit(event) {
        event.preventDefault();
        form.transform((data) => ({ ...data, _method: 'put' }));
        form.post('/admin/settings', { preserveScroll: true, forceFormData: true });
    }

    const error = (field) => (form.errors[field] ? <span className="fieldError">{form.errors[field]}</span> : null);

    return (
        <AdminLayout
            title="Réglages du site"
            subtitle="Textes, contacts, réseaux sociaux et références SEO. Les changements sont appliqués immédiatement."
        >
            <form className="adminForm" onSubmit={submit}>
                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Identité</h2>
                            <p>Le nom affiché en pied de page et dans l’en-tête.</p>
                        </div>
                    </header>
                    <div className="formGrid">
                        <label className="field">
                            <span className="field__label">Nom de la marque *</span>
                            <input type="text" value={form.data.brand_name} onChange={(event) => form.setData('brand_name', event.target.value)} required />
                            {error('brand_name')}
                        </label>
                        <label className="field">
                            <span className="field__label">Slogan</span>
                            <input type="text" value={form.data.brand_tagline} onChange={(event) => form.setData('brand_tagline', event.target.value)} />
                        </label>
                        <label className="field">
                            <span className="field__label">Nom complet du créateur *</span>
                            <input type="text" value={form.data.creator_name} onChange={(event) => form.setData('creator_name', event.target.value)} required />
                            {error('creator_name')}
                        </label>
                        <label className="field">
                            <span className="field__label">Titre affiché</span>
                            <input type="text" value={form.data.creator_title} onChange={(event) => form.setData('creator_title', event.target.value)} />
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Statut du projet (mention légale)</span>
                            <textarea rows="2" value={form.data.company_status} onChange={(event) => form.setData('company_status', event.target.value)} />
                        </label>
                    </div>
                </section>

                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Section d’accueil</h2>
                        </div>
                    </header>
                    <div className="formGrid">
                        <label className="field field--full">
                            <span className="field__label">Surtitre</span>
                            <input type="text" value={form.data.hero_eyebrow} onChange={(event) => form.setData('hero_eyebrow', event.target.value)} />
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Titre principal *</span>
                            <input type="text" value={form.data.hero_title} onChange={(event) => form.setData('hero_title', event.target.value)} required />
                            {error('hero_title')}
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Texte d’introduction *</span>
                            <textarea rows="4" value={form.data.hero_lead} onChange={(event) => form.setData('hero_lead', event.target.value)} required />
                            {error('hero_lead')}
                        </label>
                    </div>
                </section>

                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>À propos & photo</h2>
                        </div>
                    </header>
                    <div className="formGrid">
                        <label className="field field--full">
                            <span className="field__label">Titre *</span>
                            <input type="text" value={form.data.about_title} onChange={(event) => form.setData('about_title', event.target.value)} />
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Texte *</span>
                            <textarea rows="8" value={form.data.about_text} onChange={(event) => form.setData('about_text', event.target.value)} required />
                            {error('about_text')}
                        </label>
                        <label className="field">
                            <span className="field__label">Nouvelle photo</span>
                            <input type="file" accept="image/*" onChange={(event) => form.setData('about_image', event.target.files?.[0] || null)} />
                            <span className="field__hint">5 Mo maximum. Laissez vide pour conserver la photo actuelle.</span>
                        </label>
                        <label className="field">
                            <span className="field__label">Ou chemin / URL de la photo</span>
                            <input type="text" value={form.data.about_image_url} onChange={(event) => form.setData('about_image_url', event.target.value)} />
                        </label>
                        <div className="field field--full">
                            <span className="field__label">Aperçu</span>
                            <img className="coverPreview coverPreview--portrait" src={settings.about_image} alt="Photo actuelle" />
                        </div>
                        <label className="field">
                            <span className="field__label">Photo de dos (facultative)</span>
                            <input type="file" accept="image/*" onChange={(event) => form.setData('about_image_back', event.target.files?.[0] || null)} />
                            <span className="field__hint">5 Mo maximum. Dès qu’elle est ajoutée, le cadre se retourne automatiquement sur le site.</span>
                        </label>
                        <label className="field">
                            <span className="field__label">Ou chemin / URL de la photo de dos</span>
                            <input type="text" value={form.data.about_image_back_url} onChange={(event) => form.setData('about_image_back_url', event.target.value)} />
                            <span className="field__hint">Laissez vide pour désactiver le retournement.</span>
                        </label>
                        {settings.about_image_back ? (
                            <div className="field field--full">
                                <span className="field__label">Aperçu du dos</span>
                                <img className="coverPreview coverPreview--portrait" src={settings.about_image_back} alt="Photo de dos actuelle" />
                            </div>
                        ) : null}
                    </div>
                </section>

                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Contact</h2>
                        </div>
                    </header>
                    <div className="formGrid">
                        <label className="field">
                            <span className="field__label">E-mail public *</span>
                            <input type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} required />
                            {error('email')}
                        </label>
                        <label className="field">
                            <span className="field__label">E-mail de notification *</span>
                            <input type="email" value={form.data.notification_email} onChange={(event) => form.setData('notification_email', event.target.value)} required />
                            {error('notification_email')}
                        </label>
                        <label className="field">
                            <span className="field__label">Téléphone principal</span>
                            <input type="text" value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} />
                        </label>
                        <label className="field">
                            <span className="field__label">Téléphone secondaire</span>
                            <input type="text" value={form.data.phone_alt} onChange={(event) => form.setData('phone_alt', event.target.value)} />
                        </label>
                        <label className="field">
                            <span className="field__label">Numéro WhatsApp (format international)</span>
                            <input type="text" value={form.data.whatsapp} onChange={(event) => form.setData('whatsapp', event.target.value)} placeholder="2290143171612" />
                        </label>
                        <label className="field">
                            <span className="field__label">Localisation</span>
                            <input type="text" value={form.data.location} onChange={(event) => form.setData('location', event.target.value)} />
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Texte de disponibilité</span>
                            <input
                                type="text"
                                value={form.data.availability_text}
                                onChange={(event) => form.setData('availability_text', event.target.value)}
                                placeholder="Disponible pour de nouveaux projets — réponse sous 24 h"
                            />
                            <span className="field__hint">Affiché en badge sur l’accueil et la page CV. Laissez vide pour le masquer.</span>
                            {error('availability_text')}
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Lien de réservation d’appel</span>
                            <input
                                type="url"
                                value={form.data.booking_url}
                                onChange={(event) => form.setData('booking_url', event.target.value)}
                                placeholder="https://cal.com/joseph-oke/15min"
                            />
                            <span className="field__hint">Cal.com, Calendly ou équivalent. Utilisé par le bouton « Réserver un appel de 15 min ». Laissez vide pour masquer ce bouton.</span>
                            {error('booking_url')}
                        </label>
                    </div>
                </section>

                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Réseaux & CV</h2>
                        </div>
                    </header>
                    <div className="formGrid">
                        <label className="field">
                            <span className="field__label">GitHub</span>
                            <input type="url" value={form.data.github} onChange={(event) => form.setData('github', event.target.value)} />
                            {error('github')}
                        </label>
                        <label className="field">
                            <span className="field__label">LinkedIn</span>
                            <input type="url" value={form.data.linkedin} onChange={(event) => form.setData('linkedin', event.target.value)} />
                            {error('linkedin')}
                        </label>
                        <label className="field">
                            <span className="field__label">Facebook</span>
                            <input type="url" value={form.data.facebook} onChange={(event) => form.setData('facebook', event.target.value)} />
                            {error('facebook')}
                        </label>
                        <label className="field">
                            <span className="field__label">X (Twitter)</span>
                            <input type="url" value={form.data.x} onChange={(event) => form.setData('x', event.target.value)} />
                            {error('x')}
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Remplacer le CV (PDF)</span>
                            <input
                                type="file"
                                accept="application/pdf,.pdf"
                                onChange={(event) => form.setData('cv_file', event.target.files?.[0] || null)}
                            />
                            <span className="field__hint">PDF uniquement, 10 Mo maximum. L’ancien fichier est supprimé automatiquement.</span>
                            {error('cv_file')}
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Lien du CV</span>
                            <input
                                type="text"
                                value={form.data.cv_url}
                                onChange={(event) => form.setData('cv_url', event.target.value)}
                                placeholder="/documents/CV-Joseph-OKE.pdf"
                            />
                            <span className="field__hint">URL complète ou chemin du fichier sur le site, par exemple /documents/CV-Joseph-OKE.pdf.</span>
                            {form.data.cv_url ? (
                                <span className="field__hint">
                                    <a href={form.data.cv_url} target="_blank" rel="noopener noreferrer">
                                        Ouvrir le CV actuel
                                    </a>
                                </span>
                            ) : null}
                            {error('cv_url')}
                        </label>
                    </div>
                </section>

                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Référencement & pied de page</h2>
                        </div>
                    </header>
                    <div className="formGrid">
                        <label className="field field--full">
                            <span className="field__label">Titre SEO</span>
                            <input type="text" value={form.data.seo_title} onChange={(event) => form.setData('seo_title', event.target.value)} />
                            <span className="field__hint">{form.data.seo_title.length} caractères (idéalement moins de 60).</span>
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Description SEO</span>
                            <textarea rows="3" value={form.data.seo_description} onChange={(event) => form.setData('seo_description', event.target.value)} />
                            <span className="field__hint">{form.data.seo_description.length} caractères (idéalement 150–160).</span>
                        </label>
                        <label className="field field--full">
                            <span className="field__label">Note de pied de page</span>
                            <input type="text" value={form.data.footer_note} onChange={(event) => form.setData('footer_note', event.target.value)} />
                        </label>
                    </div>
                </section>

                <div className="adminForm__footer adminForm__footer--sticky">
                    <span className="field__hint">Les modifications sont visibles immédiatement sur le site.</span>
                    <button type="submit" className="btn btn--primary" disabled={form.processing}>
                        {form.processing ? 'Enregistrement…' : 'Enregistrer les réglages'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
