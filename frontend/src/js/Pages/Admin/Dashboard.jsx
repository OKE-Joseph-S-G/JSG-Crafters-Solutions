import { Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

const statusClass = (status) => `badge badge--${status}`;

export default function Dashboard({ stats, recent }) {
    const cards = [
        { label: 'Nouvelles demandes', value: stats.new, icon: 'ti-inbox', href: '/admin/quotes?status=new' },
        { label: 'Devis au total', value: stats.total, icon: 'ti-file-invoice', href: '/admin/quotes' },
        { label: 'Devis répondus', value: stats.replied, icon: 'ti-circle-check', href: '/admin/quotes?status=replied' },
        { label: 'Projets publiés', value: stats.projects, icon: 'ti-folder', href: '/admin/projects' },
        { label: 'Services actifs', value: stats.services, icon: 'ti-list-details', href: '/admin/services' },
        { label: 'Témoignages', value: stats.testimonials, icon: 'ti-message-quote', href: '/admin/testimonials' },
    ];

    return (
        <AdminLayout
            title="Tableau de bord"
            subtitle="Vue d’ensemble de l’activité et des demandes reçues."
            actions={
                <Link href="/admin/settings" className="btn btn--ghost btn--small">
                    <i className="ti ti-settings" aria-hidden="true" /> Réglages du site
                </Link>
            }
        >
            <div className="statGrid">
                {cards.map((card) => (
                    <Link href={card.href} className="statCard" key={card.label}>
                        <span className="statCard__icon">
                            <i className={`ti ${card.icon}`} aria-hidden="true" />
                        </span>
                        <strong>{card.value}</strong>
                        <span>{card.label}</span>
                    </Link>
                ))}
            </div>

            <section className="adminPanel">
                <header className="adminPanel__header">
                    <div>
                        <h2>Dernières demandes</h2>
                        <p>Les six demandes de devis les plus récentes.</p>
                    </div>
                    <Link href="/admin/quotes" className="btn btn--ghost btn--small">
                        Tout voir <i className="ti ti-arrow-right" aria-hidden="true" />
                    </Link>
                </header>

                {recent.length ? (
                    <div className="tableWrap">
                        <table className="dataTable">
                            <thead>
                                <tr>
                                    <th>Client</th>
                                    <th>Service</th>
                                    <th>Budget</th>
                                    <th>Reçue</th>
                                    <th>Statut</th>
                                    <th aria-label="Actions" />
                                </tr>
                            </thead>
                            <tbody>
                                {recent.map((quote) => (
                                    <tr key={quote.id}>
                                        <td>
                                            <strong>{quote.name}</strong>
                                            <span>{quote.phone}</span>
                                        </td>
                                        <td>{quote.service}</td>
                                        <td>{quote.budget_label}</td>
                                        <td>{new Date(quote.created_at).toLocaleDateString('fr-FR')}</td>
                                        <td>
                                            <span className={statusClass(quote.status)}>{quote.status_label}</span>
                                        </td>
                                        <td className="dataTable__actions">
                                            <Link href={`/admin/quotes/${quote.id}`} className="iconBtn" title="Ouvrir">
                                                <i className="ti ti-arrow-right" aria-hidden="true" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="emptyState">Aucune demande pour le moment.</p>
                )}
            </section>

            <section className="adminPanel">
                <header className="adminPanel__header">
                    <div>
                        <h2>Raccourcis</h2>
                        <p>Les actions les plus courantes.</p>
                    </div>
                </header>
                <div className="quickGrid">
                    <Link href="/admin/projects/create" className="quickCard">
                        <i className="ti ti-plus" aria-hidden="true" />
                        <span>Ajouter un projet</span>
                    </Link>
                    <Link href="/admin/services" className="quickCard">
                        <i className="ti ti-list-details" aria-hidden="true" />
                        <span>Modifier les tarifs</span>
                    </Link>
                    <Link href="/admin/journey" className="quickCard">
                        <i className="ti ti-route" aria-hidden="true" />
                        <span>Mettre à jour le parcours</span>
                    </Link>
                    <Link href="/admin/faqs" className="quickCard">
                        <i className="ti ti-help-circle" aria-hidden="true" />
                        <span>Gérer la FAQ</span>
                    </Link>
                </div>
            </section>
        </AdminLayout>
    );
}
