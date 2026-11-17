import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import AdminModal from '../../../Components/Admin/AdminModal';

function TestimonialForm({ testimonial, onClose }) {
    const form = useForm({
        name: testimonial?.name || '',
        role: testimonial?.role || '',
        company: testimonial?.company || '',
        quote: testimonial?.quote || '',
        rating: testimonial?.rating || 5,
        sort: testimonial?.sort ?? 0,
        is_active: testimonial?.is_active ?? true,
    });

    function submit(event) {
        event.preventDefault();
        const options = { preserveScroll: true, onSuccess: onClose };
        const payload = { ...form.data, rating: Number(form.data.rating) || null };

        if (testimonial) {
            form.transform(() => payload);
            form.put(`/admin/testimonials/${testimonial.id}`, options);
        } else {
            form.transform(() => payload);
            form.post('/admin/testimonials', options);
        }
    }

    return (
        <form className="adminForm" onSubmit={submit}>
            <div className="formGrid">
                <label className="field">
                    <span className="field__label">Nom *</span>
                    <input type="text" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} required />
                    {form.errors.name ? <span className="fieldError">{form.errors.name}</span> : null}
                </label>
                <label className="field">
                    <span className="field__label">Fonction</span>
                    <input type="text" value={form.data.role} onChange={(event) => form.setData('role', event.target.value)} placeholder="Gérante, Directeur…" />
                </label>
                <label className="field">
                    <span className="field__label">Entreprise</span>
                    <input type="text" value={form.data.company} onChange={(event) => form.setData('company', event.target.value)} />
                </label>
                <label className="field">
                    <span className="field__label">Note (1 à 5)</span>
                    <input type="number" min="1" max="5" value={form.data.rating} onChange={(event) => form.setData('rating', event.target.value)} />
                </label>
                <label className="field field--full">
                    <span className="field__label">Témoignage *</span>
                    <textarea rows="5" value={form.data.quote} onChange={(event) => form.setData('quote', event.target.value)} required />
                    {form.errors.quote ? <span className="fieldError">{form.errors.quote}</span> : null}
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
                    {testimonial ? 'Enregistrer' : 'Ajouter'}
                </button>
            </div>
        </form>
    );
}

export default function TestimonialsIndex({ testimonials }) {
    const [modal, setModal] = useState(null);

    function destroy(testimonial) {
        if (window.confirm(`Supprimer le témoignage de « ${testimonial.name} » ?`)) {
            router.delete(`/admin/testimonials/${testimonial.id}`, { preserveScroll: true });
        }
    }

    return (
        <AdminLayout
            title="Témoignages"
            subtitle="N’affichez que des retours réels et vérifiables. La section reste masquée tant qu’aucun témoignage n’est actif."
            actions={
                <button type="button" className="btn btn--primary btn--small" onClick={() => setModal('new')}>
                    <i className="ti ti-plus" aria-hidden="true" /> Nouveau témoignage
                </button>
            }
        >
            <section className="adminPanel">
                {testimonials.length ? (
                    <div className="tableWrap">
                        <table className="dataTable">
                            <thead>
                                <tr>
                                    <th>Auteur</th>
                                    <th>Témoignage</th>
                                    <th>Note</th>
                                    <th>Statut</th>
                                    <th aria-label="Actions" />
                                </tr>
                            </thead>
                            <tbody>
                                {testimonials.map((testimonial) => (
                                    <tr key={testimonial.id}>
                                        <td>
                                            <strong>{testimonial.name}</strong>
                                            <span>{[testimonial.role, testimonial.company].filter(Boolean).join(' · ')}</span>
                                        </td>
                                        <td className="dataTable__quote">{testimonial.quote}</td>
                                        <td>{testimonial.rating ? `${testimonial.rating}/5` : '—'}</td>
                                        <td>
                                            <span className={`badge ${testimonial.is_active ? 'badge--published' : 'badge--draft'}`}>
                                                {testimonial.is_active ? 'Actif' : 'Masqué'}
                                            </span>
                                        </td>
                                        <td className="dataTable__actions">
                                            <button type="button" className="iconBtn" onClick={() => setModal(testimonial)} title="Modifier">
                                                <i className="ti ti-pencil" aria-hidden="true" />
                                            </button>
                                            <button type="button" className="iconBtn iconBtn--danger" onClick={() => destroy(testimonial)} title="Supprimer">
                                                <i className="ti ti-trash" aria-hidden="true" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="emptyState">Aucun témoignage enregistré. La section n’apparaît pas sur le site.</p>
                )}
            </section>

            <AdminModal
                open={modal !== null}
                title={modal === 'new' ? 'Nouveau témoignage' : `Modifier « ${modal?.name} »`}
                onClose={() => setModal(null)}
                wide
            >
                {modal !== null ? (
                    <TestimonialForm key={modal === 'new' ? 'new' : modal.id} testimonial={modal === 'new' ? null : modal} onClose={() => setModal(null)} />
                ) : null}
            </AdminModal>
        </AdminLayout>
    );
}
