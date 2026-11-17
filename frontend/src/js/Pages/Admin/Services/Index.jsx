import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import AdminModal from '../../../Components/Admin/AdminModal';

function ServiceForm({ service, onClose }) {
    const form = useForm({
        name: service?.name || '',
        icon: service?.icon || 'ti ti-code',
        summary: service?.summary || '',
        price_from: service?.price_from ?? '',
        price_to: service?.price_to ?? '',
        unit: service?.unit || '',
        features: (service?.features || []).join('\n'),
        sort: service?.sort ?? 0,
        is_active: service?.is_active ?? true,
    });

    function submit(event) {
        event.preventDefault();
        form.transform((data) => ({
            ...data,
            features: data.features
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean),
            price_from: data.price_from === '' ? null : Number(data.price_from),
            price_to: data.price_to === '' ? null : Number(data.price_to),
        }));

        const options = { preserveScroll: true, onSuccess: onClose };

        if (service) {
            form.put(`/admin/services/${service.id}`, options);
        } else {
            form.post('/admin/services', options);
        }
    }

    return (
        <form className="adminForm" onSubmit={submit}>
            <div className="formGrid">
                <label className="field">
                    <span className="field__label">Nom du service *</span>
                    <input
                        type="text"
                        value={form.data.name}
                        onChange={(event) => form.setData('name', event.target.value)}
                        required
                    />
                    {form.errors.name ? <span className="fieldError">{form.errors.name}</span> : null}
                </label>

                <label className="field">
                    <span className="field__label">Icône Tabler</span>
                    <input
                        type="text"
                        value={form.data.icon}
                        onChange={(event) => form.setData('icon', event.target.value)}
                        placeholder="ti ti-code"
                    />
                    <span className="field__hint">
                        Nom d’icône de <a href="https://tabler.io/icons" target="_blank" rel="noopener noreferrer">Tabler Icons</a>.
                    </span>
                </label>

                <label className="field field--full">
                    <span className="field__label">Résumé</span>
                    <textarea
                        rows="3"
                        value={form.data.summary}
                        onChange={(event) => form.setData('summary', event.target.value)}
                    />
                </label>

                <label className="field">
                    <span className="field__label">Prix minimum (FCFA)</span>
                    <input
                        type="number"
                        min="0"
                        value={form.data.price_from}
                        onChange={(event) => form.setData('price_from', event.target.value)}
                    />
                    {form.errors.price_from ? <span className="fieldError">{form.errors.price_from}</span> : null}
                </label>

                <label className="field">
                    <span className="field__label">Prix maximum (FCFA)</span>
                    <input
                        type="number"
                        min="0"
                        value={form.data.price_to}
                        onChange={(event) => form.setData('price_to', event.target.value)}
                    />
                    {form.errors.price_to ? <span className="fieldError">{form.errors.price_to}</span> : null}
                </label>

                <label className="field">
                    <span className="field__label">Unité</span>
                    <input
                        type="text"
                        value={form.data.unit}
                        onChange={(event) => form.setData('unit', event.target.value)}
                        placeholder="mois, an…"
                    />
                </label>

                <label className="field">
                    <span className="field__label">Ordre d’affichage</span>
                    <input
                        type="number"
                        min="0"
                        value={form.data.sort}
                        onChange={(event) => form.setData('sort', event.target.value)}
                    />
                </label>

                <label className="field field--full">
                    <span className="field__label">Points inclus (un par ligne)</span>
                    <textarea
                        rows="5"
                        value={form.data.features}
                        onChange={(event) => form.setData('features', event.target.value)}
                    />
                </label>

                <label className="switch">
                    <input
                        type="checkbox"
                        checked={form.data.is_active}
                        onChange={(event) => form.setData('is_active', event.target.checked)}
                    />
                    <span>Afficher ce service sur le site</span>
                </label>
            </div>

            <div className="adminForm__footer">
                <button type="button" className="btn btn--ghost" onClick={onClose}>
                    Annuler
                </button>
                <button type="submit" className="btn btn--primary" disabled={form.processing}>
                    {service ? 'Enregistrer' : 'Ajouter le service'}
                </button>
            </div>
        </form>
    );
}

export default function ServicesIndex({ services }) {
    const [modal, setModal] = useState(null);

    function destroy(service) {
        if (window.confirm(`Supprimer le service « ${service.name} » ?`)) {
            router.delete(`/admin/services/${service.id}`, { preserveScroll: true });
        }
    }

    return (
        <AdminLayout
            title="Services & tarifs"
            subtitle="Gérez les offres, les fourchettes de prix et les points inclus."
            actions={
                <button type="button" className="btn btn--primary btn--small" onClick={() => setModal('new')}>
                    <i className="ti ti-plus" aria-hidden="true" /> Nouveau service
                </button>
            }
        >
            <section className="adminPanel">
                <div className="tableWrap">
                    <table className="dataTable">
                        <thead>
                            <tr>
                                <th>Service</th>
                                <th>Tarif affiché</th>
                                <th>Points</th>
                                <th>Ordre</th>
                                <th>Statut</th>
                                <th aria-label="Actions" />
                            </tr>
                        </thead>
                        <tbody>
                            {services.map((service) => (
                                <tr key={service.id}>
                                    <td>
                                        <strong>
                                            <i className={service.icon} aria-hidden="true" /> {service.name}
                                        </strong>
                                        <span>{service.summary}</span>
                                    </td>
                                    <td>{service.price_label}</td>
                                    <td>{service.features?.length || 0}</td>
                                    <td>{service.sort}</td>
                                    <td>
                                        <span className={`badge ${service.is_active ? 'badge--published' : 'badge--draft'}`}>
                                            {service.is_active ? 'Actif' : 'Masqué'}
                                        </span>
                                    </td>
                                    <td className="dataTable__actions">
                                        <button type="button" className="iconBtn" onClick={() => setModal(service)} title="Modifier">
                                            <i className="ti ti-pencil" aria-hidden="true" />
                                        </button>
                                        <button
                                            type="button"
                                            className="iconBtn iconBtn--danger"
                                            onClick={() => destroy(service)}
                                            title="Supprimer"
                                        >
                                            <i className="ti ti-trash" aria-hidden="true" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <AdminModal
                open={modal !== null}
                title={modal === 'new' ? 'Nouveau service' : `Modifier « ${modal?.name} »`}
                description="Le tarif affiché est généré automatiquement à partir des prix minimum et maximum."
                onClose={() => setModal(null)}
                wide
            >
                {modal !== null ? (
                    <ServiceForm key={modal === 'new' ? 'new' : modal.id} service={modal === 'new' ? null : modal} onClose={() => setModal(null)} />
                ) : null}
            </AdminModal>
        </AdminLayout>
    );
}
