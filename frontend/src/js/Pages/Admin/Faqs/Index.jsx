import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import AdminModal from '../../../Components/Admin/AdminModal';

function FaqForm({ faq, onClose }) {
    const form = useForm({
        question: faq?.question || '',
        answer: faq?.answer || '',
        sort: faq?.sort ?? 0,
        is_active: faq?.is_active ?? true,
    });

    function submit(event) {
        event.preventDefault();
        const options = { preserveScroll: true, onSuccess: onClose };
        if (faq) {
            form.put(`/admin/faqs/${faq.id}`, options);
        } else {
            form.post('/admin/faqs', options);
        }
    }

    return (
        <form className="adminForm" onSubmit={submit}>
            <div className="formGrid">
                <label className="field field--full">
                    <span className="field__label">Question *</span>
                    <input type="text" value={form.data.question} onChange={(event) => form.setData('question', event.target.value)} required />
                    {form.errors.question ? <span className="fieldError">{form.errors.question}</span> : null}
                </label>
                <label className="field field--full">
                    <span className="field__label">Réponse *</span>
                    <textarea rows="6" value={form.data.answer} onChange={(event) => form.setData('answer', event.target.value)} required />
                    {form.errors.answer ? <span className="fieldError">{form.errors.answer}</span> : null}
                </label>
                <label className="field">
                    <span className="field__label">Ordre d’affichage</span>
                    <input type="number" min="0" value={form.data.sort} onChange={(event) => form.setData('sort', event.target.value)} />
                </label>
                <label className="switch">
                    <input type="checkbox" checked={form.data.is_active} onChange={(event) => form.setData('is_active', event.target.checked)} />
                    <span>Afficher sur le site</span>
                </label>
            </div>

            <div className="adminForm__footer">
                <button type="button" className="btn btn--ghost" onClick={onClose}>Annuler</button>
                <button type="submit" className="btn btn--primary" disabled={form.processing}>
                    {faq ? 'Enregistrer' : 'Ajouter'}
                </button>
            </div>
        </form>
    );
}

export default function FaqsIndex({ faqs }) {
    const [modal, setModal] = useState(null);

    function destroy(faq) {
        if (window.confirm('Supprimer cette question ?')) {
            router.delete(`/admin/faqs/${faq.id}`, { preserveScroll: true });
        }
    }

    return (
        <AdminLayout
            title="Questions fréquentes"
            subtitle="Les réponses affichées sur la page d’accueil."
            actions={
                <button type="button" className="btn btn--primary btn--small" onClick={() => setModal('new')}>
                    <i className="ti ti-plus" aria-hidden="true" /> Nouvelle question
                </button>
            }
        >
            <section className="adminPanel">
                {faqs.length ? (
                    <div className="faqAdmin">
                        {faqs.map((faq) => (
                            <article className="faqAdmin__item" key={faq.id}>
                                <div>
                                    <strong>{faq.question}</strong>
                                    <p>{faq.answer}</p>
                                    <span className={`badge ${faq.is_active ? 'badge--published' : 'badge--draft'}`}>
                                        {faq.is_active ? 'Active' : 'Masquée'}
                                    </span>
                                </div>
                                <div className="dataTable__actions">
                                    <button type="button" className="iconBtn" onClick={() => setModal(faq)} title="Modifier">
                                        <i className="ti ti-pencil" aria-hidden="true" />
                                    </button>
                                    <button type="button" className="iconBtn iconBtn--danger" onClick={() => destroy(faq)} title="Supprimer">
                                        <i className="ti ti-trash" aria-hidden="true" />
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="emptyState">Aucune question enregistrée.</p>
                )}
            </section>

            <AdminModal
                open={modal !== null}
                title={modal === 'new' ? 'Nouvelle question' : 'Modifier la question'}
                onClose={() => setModal(null)}
                wide
            >
                {modal !== null ? (
                    <FaqForm key={modal === 'new' ? 'new' : modal.id} faq={modal === 'new' ? null : modal} onClose={() => setModal(null)} />
                ) : null}
            </AdminModal>
        </AdminLayout>
    );
}
