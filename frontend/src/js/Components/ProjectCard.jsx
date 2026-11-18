import { useRef } from 'react';
import LocalizedLink from './LocalizedLink';
import { categoryLabel } from '../lib/projectCategories';
import { useT } from '../lib/i18n';

const MAX_TILT = 3.5;

function canTilt() {
    return (
        typeof window !== 'undefined' &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

export default function ProjectCard({ project, index = 0 }) {
    const t = useT();
    const visualRef = useRef(null);

    const handleMove = (event) => {
        const element = visualRef.current;

        if (!element || !canTilt()) {
            return;
        }

        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        element.style.setProperty('--tilt-x', `${(-y * MAX_TILT).toFixed(2)}deg`);
        element.style.setProperty('--tilt-y', `${(x * MAX_TILT).toFixed(2)}deg`);
    };

    const handleLeave = () => {
        const element = visualRef.current;

        if (!element) {
            return;
        }

        element.style.setProperty('--tilt-x', '0deg');
        element.style.setProperty('--tilt-y', '0deg');
    };

    return (
        <article
            className="projectCard reveal"
            style={{ transitionDelay: `${(index % 3) * 70}ms` }}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
        >
            <LocalizedLink href={`/projets/${project.slug}`} className="projectCard__visual" ref={visualRef}>
                <img
                    src={project.cover_url}
                    alt={`Aperçu du projet ${project.title}`}
                    loading="lazy"
                    width="800"
                    height="500"
                />
                <span className="projectCard__overlay" aria-hidden="true">
                    <span>Voir le projet</span>
                    <i className="ti ti-arrow-up-right" aria-hidden="true" />
                </span>
            </LocalizedLink>

            <div className="projectCard__meta">
                <span>{t(categoryLabel(project.category))}</span>
                {project.year ? <span>{project.year}</span> : null}
                {project.is_featured ? <span className="projectCard__star">{t('Sélection')}</span> : null}
            </div>

            <h3>
                <LocalizedLink href={`/projets/${project.slug}`}>{project.title}</LocalizedLink>
            </h3>
            <p>{project.summary}</p>

            {project.result ? (
                <div className="projectCard__proof">
                    <span className="projectCard__proofLabel">
                        <i className="ti ti-trending-up" aria-hidden="true" />
                        {t('Résultat')}
                    </span>
                    <p>{project.result}</p>
                </div>
            ) : null}

            {project.tech?.length ? (
                <div className="techList">
                    {project.tech.map((tech) => (
                        <span className="techBadge" key={tech}>
                            {tech}
                        </span>
                    ))}
                </div>
            ) : null}

            <div className="projectCard__actions">
                <LocalizedLink href={`/projets/${project.slug}`} className="btn btn--ghost btn--small">
                    {t('Étude de cas')}
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                </LocalizedLink>
                {project.github_url ? (
                    <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="iconBtn"
                        aria-label={`Code source de ${project.title}`}
                        title="Code source"
                    >
                        <i className="ti ti-brand-github" aria-hidden="true" />
                    </a>
                ) : null}
                {project.demo_url ? (
                    <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="iconBtn"
                        aria-label={`Démo de ${project.title}`}
                        title={t('Démo en ligne')}
                    >
                        <i className="ti ti-external-link" aria-hidden="true" />
                    </a>
                ) : null}
            </div>
        </article>
    );
}
