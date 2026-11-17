import { Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import AdminModal from '../../../Components/Admin/AdminModal';

export default function QuoteShow({ quote, statuses }) {
    const [confirmDelete, setConfirmDelete] = useState(false);
    const isEnglish = quote.locale === 'en';

    const replySubject = isEnglish
        ? `Your quote request — ${quote.service}`
        : `Votre demande de devis — ${quote.service}`;

    const replyBody = isEnglish
        ? `Hello ${quote.name},\n\nThank you for your message. I have reviewed your ${quote.service.toLowerCase()} project.\n\nCould you confirm a few details:\n- the exact scope expected;\n- your timeline;\n- the essential features.\n\nI can then send you a detailed proposal.\n\nKind regards,\nGbènakpon Sèkloka Joseph OKE\nFounder of JSG Crafters Solutions`
        : `Bonjour ${quote.name},\n\nMerci pour votre message. J’ai bien pris connaissance de votre projet de ${quote.service.toLowerCase()}.\n\nPouvez-vous me confirmer quelques éléments :\n- le périmètre exact attendu ;\n- vos délais ;\n- les fonctionnalités indispensables.\n\nJe pourrai ainsi vous transmettre une proposition détaillée.\n\nBien cordialement,\nGbènakpon Sèkloka Joseph OKE\nCréateur de JSG Crafters Solutions`;

    const statusForm = useForm({
        status: quote.status,
        admin_note: quote.admin_note || '',
    });

    const replyForm = useForm({
        subject: replySubject,
        body: replyBody,
    });

    function saveStatus(event) {
        event.preventDefault();
        statusForm.patch(`/admin/quotes/${quote.id}/status`, { preserveScroll: true });
    }

    function sendReply(event) {
        event.preventDefault();
        replyForm.post(`/admin/quotes/${quote.id}/reply`, {
            preserveScroll: true,
            onSuccess: () => replyForm.reset('body'),
        });
    }

    function destroy() {
        router.delete(`/admin/quotes/${quote.id}`);
    }

    return (
        <AdminLayout
            title={`Demande #${quote.id}`}
            subtitle={`Reçue le ${new Date(quote.created_at).toLocaleString('fr-FR')}`}
            actions={
                <div className="toolbar__actions">
                    <Link href="/admin/quotes" className="btn btn--ghost btn--small">
                        <i className="ti ti-arrow-left" aria-hidden="true" /> Toutes les demandes
                    </Link>
                    <a href={`/admin/quotes/${quote.id}/pdf`} className="btn btn--ghost btn--small">
                        <i className="ti ti-file-download" aria-hidden="true" /> PDF
                    </a>
                    <button type="button" className="btn btn--danger btn--small" onClick={() => setConfirmDelete(true)}>
                        <i className="ti ti-trash" aria-hidden="true" /> Supprimer
                    </button>
                </div>
            }
        >
            <div className="quoteLayout">
                <div className="quoteLayout__main">
                    <section className="adminPanel">
                        <header className="adminPanel__header">
                            <div>
                                <h2>{quote.name}</h2>
                                <p>{quote.service} · {quote.budget_label}</p>
                            </div>
                            <span className={`badge badge--${quote.status}`}>{quote.status_label}</span>
                            <span className="badge badge--featured">{quote.locale_label}</span>
                        </header>

                        <div className="detailGrid">
                            <div>
                                <span>Pays identifié.</span>
                                <strong>{quote.country_label}</strong>
                            </div>
                            <div>
                                <span>Téléphone / WhatsApp</span>
                                <a href={`https://wa.me/${quote.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer">
                                    {quote.phone}
                                </a>
                            </div>
                            <div>
                                <span>E-mail</span>
                                {quote.email ? <a href={`mailto:${quote.email}`}>{quote.email}</a> : <em>Non fourni</em>}
                            </div>
                            <div>
                                <span>Budget annoncé</span>
                                <strong>{quote.budget_label}</strong>
                            </div>
                            <div>
                                <span>Date de réception</span>
                                <strong>{new Date(quote.created_at).toLocaleString('fr-FR')}</strong>
                            </div>
                        </div>

                        <div className="messageBox">
                            <span>Description du projet</span>
                            <p>{quote.message}</p>
                        </div>

                        <div className="metaRow">
                            <span>IP : {quote.ip || '—'}</span>
                            <span>Navigateur : {quote.user_agent || '—'}</span>
                        </div>
                    </section>

                    <section className="adminPanel">
                        <header className="adminPanel__header">
                            <div>
                                <h2>Répondre au client</h2>
                                <p>La réponse est envoyée par e-mail et archivée dans cette demande.</p>
                                {isEnglish ? (
                                    <p className="field__hint">
                                        Client anglophone : le modèle de réponse est en anglais. Vérifiez le texte avant
                                        d’envoyer.
                                    </p>
                                ) : null}
                            </div>
                        </header>

                        {quote.email ? (
                            <form className="adminForm" onSubmit={sendReply}>
                                <label className="field">
                                    <span className="field__label">Objet</span>
                                    <input
                                        type="text"
                                        value={replyForm.data.subject}
                                        onChange={(event) => replyForm.setData('subject', event.target.value)}
                                        required
                                    />
                                    {replyForm.errors.subject ? (
                                        <span className="fieldError">{replyForm.errors.subject}</span>
                                    ) : null}
                                </label>

                                <label className="field">
                                    <span className="field__label">Message</span>
                                    <textarea
                                        rows="12"
                                        value={replyForm.data.body}
                                        onChange={(event) => replyForm.setData('body', event.target.value)}
                                        required
                                    />
                                    {replyForm.errors.body ? (
                                        <span className="fieldError">{replyForm.errors.body}</span>
                                    ) : null}
                                </label>

                                <div className="adminForm__footer">
                                    <button type="submit" className="btn btn--primary" disabled={replyForm.processing}>
                                        {replyForm.processing ? 'Envoi…' : 'Envoyer la réponse'}
                                        <i className="ti ti-send" aria-hidden="true" />
                                    </button>
                                    <span className="field__hint">
                                        La réponse part par e-mail via le compte Gmail configuré et reste archivée ici.
                                    </span>
                                </div>
                            </form>
                        ) : (
                            <p className="emptyState">
                                Ce client n’a pas laissé d’adresse e-mail. Contactez-le par téléphone ou WhatsApp.
                            </p>
                        )}
                    </section>

                    {quote.replies?.length ? (
                        <section className="adminPanel">
                            <header className="adminPanel__header">
                                <div>
                                    <h2>Historique des réponses</h2>
                                    <p>{quote.replies.length} réponse(s) envoyée(s).</p>
                                </div>
                            </header>

                            <div className="replyList">
                                {quote.replies.map((reply) => (
                                    <article className="replyItem" key={reply.id}>
                                        <header>
                                            <strong>{reply.subject}</strong>
                                            <span>
                                                {reply.sent_at
                                                    ? new Date(reply.sent_at).toLocaleString('fr-FR')
                                                    : 'Non envoyé'}
                                            </span>
                                        </header>
                                        <p>{reply.body}</p>
                                        <em>Par {reply.user?.name || 'Administrateur'}</em>
                                    </article>
                                ))}
                            </div>
                        </section>
                    ) : null}
                </div>

                <aside className="quoteLayout__aside">
                    <section className="adminPanel">
                        <header className="adminPanel__header">
                            <div>
                                <h2>Suivi interne</h2>
                                <p>Statut et note privée.</p>
                            </div>
                        </header>

                        <form className="adminForm" onSubmit={saveStatus}>
                            <label className="field">
                                <span className="field__label">Statut</span>
                                <select
                                    value={statusForm.data.status}
                                    onChange={(event) => statusForm.setData('status', event.target.value)}
                                >
                                    {Object.entries(statuses).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="field">
                                <span className="field__label">Note privée</span>
                                <textarea
                                    rows="6"
                                    value={statusForm.data.admin_note}
                                    onChange={(event) => statusForm.setData('admin_note', event.target.value)}
                                    placeholder="Rappels, prochaines étapes…"
                                />
                            </label>

                            <button type="submit" className="btn btn--primary btn--small" disabled={statusForm.processing}>
                                Enregistrer
                            </button>
                        </form>
                    </section>

                    <section className="adminPanel">
                        <header className="adminPanel__header">
                            <div>
                                <h2>Actions rapides</h2>
                            </div>
                        </header>
                        <div className="stack">
                            <a href={`mailto:${quote.email || ''}`} className="btn btn--ghost btn--small">
                                <i className="ti ti-mail" aria-hidden="true" /> Écrire par e-mail
                            </a>
                            <a
                                href={`https://wa.me/${quote.phone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn--ghost btn--small"
                            >
                                <i className="ti ti-brand-whatsapp" aria-hidden="true" /> Ouvrir WhatsApp
                            </a>
                            <a href={`tel:${quote.phone.replace(/\s/g, '')}`} className="btn btn--ghost btn--small">
                                <i className="ti ti-phone" aria-hidden="true" /> Appeler
                            </a>
                            <a href={`/admin/quotes/${quote.id}/pdf`} className="btn btn--ghost btn--small">
                                <i className="ti ti-file-download" aria-hidden="true" /> Télécharger le PDF
                            </a>
                        </div>
                    </section>
                </aside>
            </div>

            <AdminModal
                open={confirmDelete}
                title="Supprimer cette demande ?"
                description="Cette action est définitive. L’historique des réponses sera également supprimé."
                onClose={() => setConfirmDelete(false)}
            >
                <div className="stack">
                    <p>
                        Demande #{quote.id} — {quote.name} ({quote.service})
                    </p>
                    <div className="toolbar__actions">
                        <button type="button" className="btn btn--ghost" onClick={() => setConfirmDelete(false)}>
                            Annuler
                        </button>
                        <button type="button" className="btn btn--danger" onClick={destroy}>
                            Supprimer définitivement
                        </button>
                    </div>
                </div>
            </AdminModal>
        </AdminLayout>
    );
}
