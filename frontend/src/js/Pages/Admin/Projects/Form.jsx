import { Link, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';

function GalleryManager({ project }) {
    const [files, setFiles] = useState([]);
    const [captions, setCaptions] = useState('');

    function upload(event) {
        event.preventDefault();

        if (!files.length) {
            return;
        }

        const captionLines = captions.split('\n');
        const form = new FormData();
        files.forEach((file) => form.append('images[]', file));
        captionLines.forEach((line) => form.append('captions[]', line));

        router.post(`/admin/projects/${project.id}/images`, form, {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => {
                setFiles([]);
                setCaptions('');
            },
        });
    }

    function removeImage(image) {
        if (window.confirm('Supprimer cette capture ?')) {
            router.delete(`/admin/projects/${project.id}/images/${image.id}`, { preserveScroll: true });
        }
    }

    return (
        <section className="adminPanel">
            <header className="adminPanel__header">
                <div>
                    <h2>Galerie du projet</h2>
                    <p>Ajoutez des captures d’écran. La première image sert souvent d’aperçu.</p>
                </div>
            </header>

            {project.images?.length ? (
                <div className="adminGallery">
                    {project.images.map((image) => (
                        <figure className="adminGallery__item" key={image.id}>
                            <img src={image.url} alt={image.caption || ''} loading="lazy" />
                            <figcaption>{image.caption || 'Sans légende'}</figcaption>
                            <button
                                type="button"
                                className="iconBtn iconBtn--danger"
                                onClick={() => removeImage(image)}
                                aria-label="Supprimer l’image"
                            >
                                <i className="ti ti-trash" aria-hidden="true" />
                            </button>
                        </figure>
                    ))}
                </div>
            ) : (
                <p className="emptyState">Aucune capture pour le moment.</p>
            )}

            <form className="adminForm adminForm--inline" onSubmit={upload}>
                <label className="field">
                    <span className="field__label">Ajouter des images (5 Mo max par image)</span>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(event) => setFiles(Array.from(event.target.files || []))}
                    />
                    {files.length ? <span className="field__hint">{files.length} fichier(s) sélectionné(s).</span> : null}
                </label>

                <label className="field">
                    <span className="field__label">Légendes (une par ligne, dans le même ordre)</span>
                    <textarea
                        rows="3"
                        value={captions}
                        onChange={(event) => setCaptions(event.target.value)}
                        placeholder={'Tableau de bord\nGestion des articles'}
                    />
                </label>

                <button type="submit" className="btn btn--primary btn--small" disabled={!files.length}>
                    Téléverser les images
                </button>
            </form>
        </section>
    );
}

export default function ProjectForm({ project }) {
    const [preview, setPreview] = useState(null);
    const isEdit = Boolean(project);

    const form = useForm({
        title: project?.title || '',
        category: project?.category || 'web',
        summary: project?.summary || '',
        description: project?.description || '',
        tech: (project?.tech || []).join(', '),
        github_url: project?.github_url || '',
        demo_url: project?.demo_url || '',
        problem: project?.problem || '',
        solution: project?.solution || '',
        result: project?.result || '',
        year: project?.year || new Date().getFullYear().toString(),
        cover: null,
        is_featured: project?.is_featured ?? false,
        is_published: project?.is_published ?? true,
        sort: project?.sort ?? 0,
    });

    function submit(event) {
        event.preventDefault();
        form.transform((data) => ({
            ...data,
            tech: data.tech
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean),
            sort: Number(data.sort) || 0,
            ...(isEdit ? { _method: 'put' } : {}),
        }));

        if (isEdit) {
            form.post(`/admin/projects/${project.id}`, {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: () => setPreview(null),
            });
        } else {
            form.post('/admin/projects', { forceFormData: true });
        }
    }

    function handleCover(event) {
        const file = event.target.files?.[0] || null;
        form.setData('cover', file);
        setPreview(file ? URL.createObjectURL(file) : null);
    }

    return (
        <AdminLayout
            title={isEdit ? 'Modifier le projet' : 'Nouveau projet'}
            subtitle={isEdit ? project.title : 'Documentez une nouvelle réalisation.'}
            actions={
                <Link href="/admin/projects" className="btn btn--ghost btn--small">
                    <i className="ti ti-arrow-left" aria-hidden="true" /> Retour à la liste
                </Link>
            }
        >
            <form className="adminForm" onSubmit={submit}>
                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Informations principales</h2>
                            <p>Le slug est généré automatiquement à partir du titre.</p>
                        </div>
                    </header>

                    <div className="formGrid">
                        <label className="field field--full">
                            <span className="field__label">Titre *</span>
                            <input
                                type="text"
                                value={form.data.title}
                                onChange={(event) => form.setData('title', event.target.value)}
                                required
                            />
                            {form.errors.title ? <span className="fieldError">{form.errors.title}</span> : null}
                        </label>

                        <label className="field">
                            <span className="field__label">Catégorie</span>
                            <select
                                value={form.data.category}
                                onChange={(event) => form.setData('category', event.target.value)}
                            >
                                <option value="web">Web</option>
                                <option value="mobile">Mobile</option>
                                <option value="design">Design</option>
                            </select>
                        </label>

                        <label className="field">
                            <span className="field__label">Année</span>
                            <input
                                type="text"
                                value={form.data.year}
                                onChange={(event) => form.setData('year', event.target.value)}
                                maxLength="10"
                            />
                        </label>

                        <label className="field field--full">
                            <span className="field__label">Résumé *</span>
                            <textarea
                                rows="3"
                                value={form.data.summary}
                                onChange={(event) => form.setData('summary', event.target.value)}
                                required
                            />
                            {form.errors.summary ? <span className="fieldError">{form.errors.summary}</span> : null}
                        </label>

                        <label className="field field--full">
                            <span className="field__label">Description complète</span>
                            <textarea
                                rows="7"
                                value={form.data.description}
                                onChange={(event) => form.setData('description', event.target.value)}
                                placeholder="Séparez les paragraphes par une ligne vide."
                            />
                        </label>

                        <label className="field field--full">
                            <span className="field__label">Technologies (séparées par des virgules)</span>
                            <input
                                type="text"
                                value={form.data.tech}
                                onChange={(event) => form.setData('tech', event.target.value)}
                                placeholder="Laravel, React, MySQL"
                            />
                        </label>
                    </div>
                </section>

                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Étude de cas</h2>
                            <p>Trois blocs courts et concrets : problème, solution, résultat.</p>
                        </div>
                    </header>

                    <div className="formGrid">
                        <label className="field">
                            <span className="field__label">Problème</span>
                            <textarea
                                rows="4"
                                value={form.data.problem}
                                onChange={(event) => form.setData('problem', event.target.value)}
                            />
                        </label>
                        <label className="field">
                            <span className="field__label">Solution</span>
                            <textarea
                                rows="4"
                                value={form.data.solution}
                                onChange={(event) => form.setData('solution', event.target.value)}
                            />
                        </label>
                        <label className="field">
                            <span className="field__label">Résultat</span>
                            <textarea
                                rows="4"
                                value={form.data.result}
                                onChange={(event) => form.setData('result', event.target.value)}
                            />
                        </label>
                    </div>
                </section>

                <section className="adminPanel">
                    <header className="adminPanel__header">
                        <div>
                            <h2>Liens, visuel et publication</h2>
                        </div>
                    </header>

                    <div className="formGrid">
                        <label className="field">
                            <span className="field__label">Dépôt GitHub</span>
                            <input
                                type="url"
                                value={form.data.github_url}
                                onChange={(event) => form.setData('github_url', event.target.value)}
                                placeholder="https://github.com/…"
                            />
                            {form.errors.github_url ? <span className="fieldError">{form.errors.github_url}</span> : null}
                        </label>

                        <label className="field">
                            <span className="field__label">Démo en ligne</span>
                            <input
                                type="url"
                                value={form.data.demo_url}
                                onChange={(event) => form.setData('demo_url', event.target.value)}
                                placeholder="https://…"
                            />
                            {form.errors.demo_url ? <span className="fieldError">{form.errors.demo_url}</span> : null}
                        </label>

                        <label className="field">
                            <span className="field__label">Image de couverture</span>
                            <input type="file" accept="image/*" onChange={handleCover} />
                            <span className="field__hint">5 Mo maximum. Laissez vide pour conserver l’image actuelle.</span>
                            {form.errors.cover ? <span className="fieldError">{form.errors.cover}</span> : null}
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

                        {(preview || project?.cover_url) ? (
                            <div className="field field--full">
                                <span className="field__label">Aperçu</span>
                                <img
                                    className="coverPreview"
                                    src={preview || project.cover_url}
                                    alt="Aperçu de la couverture"
                                />
                            </div>
                        ) : null}

                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={form.data.is_published}
                                onChange={(event) => form.setData('is_published', event.target.checked)}
                            />
                            <span>Publier sur le site</span>
                        </label>

                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={form.data.is_featured}
                                onChange={(event) => form.setData('is_featured', event.target.checked)}
                            />
                            <span>Mettre en avant (sélection)</span>
                        </label>
                    </div>
                </section>

                <div className="adminForm__footer adminForm__footer--sticky">
                    <Link href="/admin/projects" className="btn btn--ghost">
                        Annuler
                    </Link>
                    <button type="submit" className="btn btn--primary" disabled={form.processing}>
                        {form.processing ? 'Enregistrement…' : isEdit ? 'Enregistrer les modifications' : 'Créer le projet'}
                    </button>
                </div>
            </form>

            {isEdit ? <GalleryManager project={project} /> : null}
        </AdminLayout>
    );
}
