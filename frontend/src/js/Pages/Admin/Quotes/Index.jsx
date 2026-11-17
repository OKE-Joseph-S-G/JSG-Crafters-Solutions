import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function QuotesIndex({ quotes, filters, statuses }) {
    const [search, setSearch] = useState(filters.q || '');

    function destroy(quote) {
        if (window.confirm(`Supprimer la demande de ${quote.name} ? Cette action est irréversible.`)) {
            router.delete(`/admin/quotes/${quote.id}`, { preserveScroll: true });
        }
    }

    function applyFilter(status) {
        router.get('/admin/quotes', { status: status || undefined, q: search || undefined }, { preserveState: true });
    }

    function submitSearch(event) {
        event.preventDefault();
        applyFilter(filters.status);
    }

    return (
        <AdminLayout
            title="Demandes de devis"
            subtitle="Consultez, qualifiez et répondez aux demandes envoyées depuis le site."
        >
            <div className="toolbar">
                <div className="filterBar filterBar--admin" role="group" aria-label="Filtrer par statut">
                    <button
                        type="button"
                        className={`filterBar__btn ${!filters.status ? 'is-active' : ''}`}
                        onClick={() => applyFilter('')}
                    >
                        Toutes <span>{quotes.total}</span>
                    </button>
                    {Object.entries(statuses).map(([value, label]) => (
                        <button
                            key={value}
                            type="button"
                            className={`filterBar__btn ${filters.status === value ? 'is-active' : ''}`}
                            onClick={() => applyFilter(value)}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                <form className="searchBar" onSubmit={submitSearch}>
                    <i className="ti ti-search" aria-hidden="true" />
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Nom, e-mail, téléphone, service…"
                        aria-label="Rechercher une demande"
                    />
                    <button type="submit" className="btn btn--ghost btn--small">
                        Rechercher
                    </button>
                </form>
            </div>

            <section className="adminPanel">
                {quotes.data.length ? (
                    <div className="tableWrap">
                        <table className="dataTable">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Client</th>
                                    <th>Pays</th>
                                    <th>Service</th>
                                    <th>Budget</th>
                                    <th>Reçue</th>
                                    <th>Statut</th>
                                    <th aria-label="Actions" />
                                </tr>
                            </thead>
                            <tbody>
                                {quotes.data.map((quote) => (
                                    <tr key={quote.id}>
                                        <td className="dataTable__id">{quote.id}</td>
                                        <td>
                                            <strong>{quote.name}</strong>
                                            <span>{quote.email || quote.phone}</span>
                                        </td>
                                        <td>
                                            <span className="badge badge--featured">{quote.country_label}</span>
                                        </td>
                                        <td>{quote.service}</td>
                                        <td>{quote.budget_label}</td>
                                        <td>{new Date(quote.created_at).toLocaleDateString('fr-FR')}</td>
                                        <td>
                                            <span className={`badge badge--${quote.status}`}>{quote.status_label}</span>
                                        </td>
                                        <td className="dataTable__actions">
                                            <Link
                                                href={`/admin/quotes/${quote.id}`}
                                                className="btn btn--ghost btn--small"
                                            >
                                                Ouvrir
                                            </Link>
                                            <button
                                                type="button"
                                                className="iconBtn iconBtn--danger"
                                                onClick={() => destroy(quote)}
                                                title="Supprimer cette demande"
                                                aria-label={`Supprimer la demande de ${quote.name}`}
                                            >
                                                <i className="ti ti-trash" aria-hidden="true" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="emptyState">Aucune demande ne correspond à ces critères.</p>
                )}

                {quotes.links?.length > 3 ? (
                    <nav className="pagination" aria-label="Pagination">
                        {quotes.links.map((link, index) =>
                            link.url ? (
                                <Link
                                    key={index}
                                    href={link.url}
                                    className={`pagination__link ${link.active ? 'is-active' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span
                                    key={index}
                                    className="pagination__link is-disabled"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ),
                        )}
                    </nav>
                ) : null}
            </section>
        </AdminLayout>
    );
}
