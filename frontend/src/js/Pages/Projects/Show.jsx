import { useEffect, useState } from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import ContactCta from '../../Components/ContactCta';
import LocalizedLink from '../../Components/LocalizedLink';
import { categoryLabel, categoryLongLabel } from '../../lib/projectCategories';
import { useT } from '../../lib/i18n';

export default function ProjectShow({ project, related }) {
    const [lightbox, setLightbox] = useState(null);
    const t = useT();

    useEffect(() => {
        if (!lightbox) {
            return;
        }

        const onKey = (event) => {
            if (event.key === 'Escape') {
                setLightbox(null);
            }
        };

        document.body.classList.add('modal-open');
        window.addEventListener('keydown', onKey);

        return () => {
            document.body.classList.remove('modal-open');
            window.removeEventListener('keydown', onKey);
        };
    }, [lightbox]);

    const caseItems = [
        { label: 'Problème', value: project.problem, icon: 'ti-alert-triangle' },
        { label: 'Solution', value: project.solution, icon: 'ti-bulb' },
        { label: 'Résultat', value: project.result, icon: 'ti-trending-up' },
    ].filter((item) => item.value);

    return (
        <PublicLayout
            title={project.title}
            description={project.summary}
            image={project.cover_url}
            type="article"
        >
            <article className="caseStudy">
                <div className="container">
                    <nav className="breadcrumb" aria-label="Fil d’Ariane">
                        <LocalizedLink href="/">{t('Accueil')}</LocalizedLink>
                        <span aria-hidden="true">/</span>
                        <LocalizedLink href="/projets">{t('Projets')}</LocalizedLink>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">{project.title}</span>
                    </nav>

                    <header className="caseHeader">
                        <div>
                            <div className="hero__eyebrow">
                                {t(categoryLongLabel(project.category))}
                                {project.year ? ` · ${project.year}` : ''}
                            </div>
                            <h1>{project.title}</h1>
                            <p className="lead">{project.summary}</p>

                            {project.tech?.length ? (
                                <div className="techList">
                                    {project.tech.map((tech) => (
                                        <span className="techBadge techBadge--lg" key={tech}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            ) : null}

                            <div className="caseHeader__actions">
                                {project.demo_url ? (
                                    <a
                                        href={project.demo_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn--primary"
                                    >
                                        {t('Voir la démo')} <i className="ti ti-external-link" aria-hidden="true" />
                                    </a>
                                ) : null}
                                {project.github_url ? (
                                    <a
                                        href={project.github_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn--ghost"
                                    >
                                        {t('Code source')} <i className="ti ti-brand-github" aria-hidden="true" />
                                    </a>
                                ) : null}
                                <LocalizedLink href="/#contact" className="btn btn--link">
                                    {t('Un projet similaire ?')} <i className="ti ti-arrow-right" aria-hidden="true" />
                                </LocalizedLink>
                            </div>
                        </div>

                        <div className="caseHeader__cover">
                            <img
                                src={project.cover_url}
                                alt={`Aperçu de ${project.title}`}
                                width="1000"
                                height="640"
                            />
                        </div>
                    </header>

                    {caseItems.length ? (
                        <div className="caseGrid">
                            {caseItems.map((item) => (
                                <div
                                    className={`caseItem ${item.label === 'Résultat' ? 'caseItem--result' : ''}`}
                                    key={item.label}
                                >
                                    <span className="caseItem__icon">
                                        <i className={`ti ${item.icon}`} aria-hidden="true" />
                                    </span>
                                    <strong>{t(item.label)}</strong>
                                    <p>{item.value}</p>
                                </div>
                            ))}
                        </div>
                    ) : null}

                    <div className="caseProof">
                        <div>
                            <strong>{project.tech?.length || 0}</strong>
                            <span>{t('technologies')}</span>
                        </div>
                        <div>
                            <strong>{project.year || '—'}</strong>
                            <span>{t('année de livraison')}</span>
                        </div>
                        <div>
                            <strong>{project.demo_url ? t('En ligne') : t('Sur demande')}</strong>
                            <span>{t('démonstration')}</span>
                        </div>
                        <div>
                            <strong>{project.github_url ? t('Public') : t('Privé')}</strong>
                            <span>{t('code source')}</span>
                        </div>
                    </div>

                    {project.description ? (
                        <div className="caseBody">
                            <h2>{t('Le projet en détail')}</h2>
                            {project.description.split('\n\n').map((paragraph) => (
                                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                            ))}
                        </div>
                    ) : null}

                    {project.images?.length ? (
                        <section className="caseGallery">
                            <h2>{t('Captures du projet')}</h2>
                            <div className="galleryGrid">
                                {project.images.map((image, index) => (
                                    <button
                                        type="button"
                                        className="galleryItem"
                                        key={image.id}
                                        onClick={() => setLightbox(index)}
                                        aria-label={`Agrandir : ${image.caption || `capture ${index + 1}`}`}
                                    >
                                        <img src={image.url} alt={image.caption || ''} loading="lazy" />
                                        {image.caption ? (
                                            <span className="galleryItem__caption">{image.caption}</span>
                                        ) : null}
                                    </button>
                                ))}
                            </div>
                        </section>
                    ) : null}

                    {related?.length ? (
                        <section className="related">
                            <h2>{t('Autres projets')}</h2>
                            <div className="relatedGrid">
                                {related.map((item) => (
                                    <LocalizedLink href={`/projets/${item.slug}`} className="relatedCard" key={item.id}>
                                        <img src={item.cover_url} alt="" loading="lazy" />
                                        <div>
                                            <span>{t(categoryLabel(item.category))}</span>
                                            <strong>{item.title}</strong>
                                        </div>
                                        <i className="ti ti-arrow-up-right" aria-hidden="true" />
                                    </LocalizedLink>
                                ))}
                            </div>
                        </section>
                    ) : null}

                    <ContactCta
                        eyebrow="Un projet similaire ?"
                        title="Passons de l’idée à un résultat mesurable."
                        text="Décrivez votre contexte : je vous réponds sous 24 h ouvrées avec une première lecture, les risques à anticiper et une estimation claire."
                    />
                </div>
            </article>

            {lightbox !== null ? (
                <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galerie du projet">
                    <button
                        type="button"
                        className="lightbox__backdrop"
                        aria-label="Fermer la galerie"
                        onClick={() => setLightbox(null)}
                    />
                    <div className="lightbox__dialog">
                        <button
                            type="button"
                            className="lightbox__close"
                            onClick={() => setLightbox(null)}
                            aria-label="Fermer"
                        >
                            <i className="ti ti-x" aria-hidden="true" />
                        </button>
                        <img
                            src={project.images[lightbox].url}
                            alt={project.images[lightbox].caption || ''}
                        />
                        <div className="lightbox__footer">
                            <button
                                type="button"
                                className="iconBtn"
                                onClick={() =>
                                    setLightbox((lightbox - 1 + project.images.length) % project.images.length)
                                }
                                aria-label={t('Image précédente')}
                            >
                                <i className="ti ti-arrow-left" aria-hidden="true" />
                            </button>
                            <span>
                                {project.images[lightbox].caption || `Capture ${lightbox + 1}`} —{' '}
                                {lightbox + 1}/{project.images.length}
                            </span>
                            <button
                                type="button"
                                className="iconBtn"
                                onClick={() => setLightbox((lightbox + 1) % project.images.length)}
                                aria-label={t('Image suivante')}
                            >
                                <i className="ti ti-arrow-right" aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </div>
            ) : null}
        </PublicLayout>
    );
}
