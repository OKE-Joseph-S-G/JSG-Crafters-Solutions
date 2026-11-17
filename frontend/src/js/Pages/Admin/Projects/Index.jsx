import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { categoryLabel } from '../../../lib/projectCategories';

export default function ProjectsIndex({ projects }) {
    const [busyId, setBusyId] = useState(null);

    function togglePublished(project) {
        if (busyId !== null) {
            return;
        }

        router.post(`/admin/projects/${project.id}/toggle-published`, {}, {
            preserveScroll: true,
            preserveState: true,
            onStart: () => setBusyId(project.id),
            onFinish: () => setBusyId(null),
        });
    }

    function destroy(project) {
        if (window.confirm(`Supprimer le projet « ${project.title} » et ses images ?`)) {
            router.delete(`/admin/projects/${project.id}`);
        }
    }

    return (
        <AdminLayout
            title="Projets"
            subtitle="Ajoutez, publiez et documentez vos réalisations."
            actions={
                <Link href="/admin/projects/create" className="btn btn--primary btn--small">
                    <i className="ti ti-plus" aria-hidden="true" /> Nouveau projet
                </Link>
            }
        >
            <section className="adminPanel">
                {projects.length ? (
                    <div className="tableWrap">
                        <table className="dataTable">
                            <thead>
                                <tr>
                                    <th>Projet</th>
                                    <th>Catégorie</th>
                                    <th>Année</th>
                                    <th>Images</th>
                                    <th>Ordre</th>
                                    <th>Statut</th>
                                    <th aria-label="Actions" />
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map((project) => (
                                    <tr key={project.id}>
                                        <td>
                                            <div className="tableProject">
                                                <img src={project.cover_url} alt="" loading="lazy" />
                                                <div>
                                                    <strong>{project.title}</strong>
                                                    <span>{project.slug}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{categoryLabel(project.category)}</td>
                                        <td>{project.year || '—'}</td>
                                        <td>{project.images_count}</td>
                                        <td>{project.sort}</td>
                                        <td>
                                            <span className={`badge ${project.is_published ? 'badge--published' : 'badge--draft'}`}>
                                                {project.is_published ? 'Publié' : 'Brouillon'}
                                            </span>
                                            {project.is_featured ? <span className="badge badge--featured">Sélection</span> : null}
                                        </td>
                                        <td className="dataTable__actions">
                                            {project.is_published ? (
                                                <Link href={`/projets/${project.slug}`} className="iconBtn" title="Voir sur le site">
                                                    <i className="ti ti-world" aria-hidden="true" />
                                                </Link>
                                            ) : null}
                                            <button
                                                type="button"
                                                className={`btn btn--small btn--publish ${project.is_published ? 'btn--ghost' : 'btn--primary'}`}
                                                onClick={() => togglePublished(project)}
                                                disabled={busyId === project.id}
                                                title={project.is_published ? 'Masquer du site' : 'Publier sur le site'}
                                            >
                                                <i
                                                    className={`ti ${project.is_published ? 'ti-eye-off' : 'ti-eye'}`}
                                                    aria-hidden="true"
                                                />
                                                {project.is_published ? 'Masquer' : 'Publier'}
                                            </button>
                                            <Link href={`/admin/projects/${project.id}/edit`} className="iconBtn" title="Modifier">
                                                <i className="ti ti-pencil" aria-hidden="true" />
                                            </Link>
                                            <button
                                                type="button"
                                                className="iconBtn iconBtn--danger"
                                                onClick={() => destroy(project)}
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
                ) : (
                    <p className="emptyState">
                        Aucun projet pour l’instant. <Link href="/admin/projects/create">Créer le premier projet</Link>.
                    </p>
                )}
            </section>
        </AdminLayout>
    );
}
