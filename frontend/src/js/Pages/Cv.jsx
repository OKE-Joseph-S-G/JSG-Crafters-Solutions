import { usePage } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';
import ContactCta from '../Components/ContactCta';
import LocalizedLink from '../Components/LocalizedLink';
import { useTimelineDraw } from '../lib/useTimelineDraw';
import { useT } from '../lib/i18n';

function groupSkills(skills) {
    return skills.reduce((groups, skill) => {
        groups[skill.category] = groups[skill.category] || [];
        groups[skill.category].push(skill);
        return groups;
    }, {});
}

export default function Cv({ experiences, educations, skills, projects }) {
    const { site } = usePage().props;
    const groups = groupSkills(skills);
    const t = useT();
    useTimelineDraw();

    const highlights = [
        {
            icon: 'ti ti-code',
            title: 'Full Stack',
            text: 'Laravel, React, Vue 3, React Native, API REST et bases SQL. Du schéma de données à l’interface finale.',
        },
        {
            icon: 'ti ti-server-cog',
            title: 'DevOps',
            text: 'Docker, CI/CD GitHub Actions, Linux, Nginx, supervision et sauvegardes restaurées, pas seulement planifiées.',
        },
        {
            icon: 'ti ti-shield-lock',
            title: 'Sécurité',
            text: 'OWASP Top 10, jetons CSRF, limitation de tentatives, validation stricte et audits applicatifs.',
        },
        {
            icon: 'ti ti-chart-arrows-vertical',
            title: 'Résultats',
            text: `${projects.length} réalisations sélectionnées, documentées avec leur problème, leur solution et leur résultat.`,
        },
    ];

    return (
        <PublicLayout
            title="CV"
            description="CV vivant de Gbènakpon Sèkloka Joseph OKE : développeur Full Stack web, mobile et DevOps. Parcours, compétences, réalisations et version PDF téléchargeable."
            image={site.about_image}
        >
            <section className="pageHero cvHero">
                <div className="container cvHero__grid">
                    <div className="cvHero__content">
                        <div className="availabilityBadge">
                            <span className="availabilityBadge__main">
                                <span className="availabilityBadge__dot" aria-hidden="true" />
                                <span>{t(site.availability_text)}</span>
                            </span>
                        </div>
                        <div className="hero__eyebrow">{t('Curriculum vitae')}</div>
                        <h1>
                            {t('Un CV vivant,')}
                            <em>{t(' pas une pièce jointe oubliée.')}</em>
                        </h1>
                        <p className="lead">
                            {t('Développeur Full Stack — web, mobile et DevOps. Cette page résume l’essentiel ; le PDF reste la version imprimable, mise à jour depuis l’administration.')}
                        </p>

                        <div className="cvMeta">
                            <span>
                                <i className="ti ti-map-pin" aria-hidden="true" /> {site.location}
                            </span>
                            <span>
                                <i className="ti ti-clock-hour-4" aria-hidden="true" /> {t('Réponse sous 24 h ouvrées')}
                            </span>
                            <span>
                                <i className="ti ti-briefcase" aria-hidden="true" /> {t('Ouvert aux missions')}
                            </span>
                        </div>

                        <div className="cvActions">
                            {site.cv_url ? (
                                <>
                                    <a
                                        href={site.cv_url}
                                        className="btn btn--primary"
                                        download
                                    >
                                        {t('Télécharger le PDF')}
                                        <i className="ti ti-download" aria-hidden="true" />
                                    </a>
                                    <a
                                        href={site.cv_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn--ghost"
                                    >
                                        {t('Ouvrir dans un onglet')}
                                        <i className="ti ti-external-link" aria-hidden="true" />
                                    </a>
                                </>
                            ) : (
                                <LocalizedLink href="/#contact" className="btn btn--primary">
                                    {t('Demander le CV')}
                                    <i className="ti ti-mail" aria-hidden="true" />
                                </LocalizedLink>
                            )}
                            {site.booking_url ? (
                                <a
                                    href={site.booking_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn--link"
                                >
                                    {t('Réserver un appel de 15 min')}
                                    <i className="ti ti-calendar-event" aria-hidden="true" />
                                </a>
                            ) : null}
                        </div>
                    </div>

                    <div className="cvPreview">
                        <div className="cvPreview__toolbar">
                            <span className="cvPreview__dot" aria-hidden="true" />
                            <span className="cvPreview__dot" aria-hidden="true" />
                            <span className="cvPreview__dot" aria-hidden="true" />
                            <span className="cvPreview__label">{t('CV — aperçu PDF')}</span>
                        </div>
                        {site.cv_url ? (
                            <a
                                href={site.cv_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cvPreview__link"
                                aria-label="Ouvrir le CV en PDF"
                            >
                                <img
                                    src="/documents/cv-preview.png"
                                    alt={t('Aperçu de la première page du CV de Gbènakpon Sèkloka Joseph OKE')}
                                />
                                <span className="cvPreview__open">
                                    <i className="ti ti-external-link" aria-hidden="true" />
                                    {t('Ouvrir le PDF')}
                                </span>
                            </a>
                        ) : (
                            <div className="cvPreview__empty">
                                <i className="ti ti-file-off" aria-hidden="true" />
                                <p>Le CV n’est pas encore disponible en ligne.</p>
                                <LocalizedLink href="/#contact" className="btn btn--ghost btn--small">
                                    Demander une copie
                                </LocalizedLink>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="sectionHead">
                        <div className="hero__eyebrow">{t('Points clés')}</div>
                        <h2>{t('Ce que j’apporte à une équipe ou à un projet.')}</h2>
                    </div>
                    <div className="cvHighlights">
                        {highlights.map((item) => (
                            <article className="cvHighlight reveal" key={item.title}>
                                <span className="cvHighlight__icon">
                                    <i className={item.icon} aria-hidden="true" />
                                </span>
                                <h3>{t(item.title)}</h3>
                                <p>{t(item.text)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section--alt">
                <div className="container cvGrid">
                    <div>
                        <div className="hero__eyebrow">{t('Expériences')}</div>
                        <h2>{t('Un parcours nourri par la pratique.')}</h2>
                        <div className="timeline cvTimeline">
                            {experiences.map((experience) => (
                                <article className="timelineItem" key={experience.id}>
                                    <span className="timelineItem__period">{experience.period}</span>
                                    <h3>{experience.role}</h3>
                                    <span className="timelineItem__meta">{experience.company}</span>
                                    {experience.description ? (
                                        <p className="timelineItem__text">{experience.description}</p>
                                    ) : null}
                                </article>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="hero__eyebrow">{t('Formation')}</div>
                        <h2>{t('Apprendre en continu, livrer avec rigueur.')}</h2>
                        <div className="cvEducation">
                            {educations.map((education) => (
                                <article className="cvEducation__item" key={education.id}>
                                    <span>{education.period}</span>
                                    <strong>{education.degree}</strong>
                                    <em>{education.school}</em>
                                    {education.description ? <p>{education.description}</p> : null}
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="sectionHead">
                        <div className="hero__eyebrow">{t('Compétences')}</div>
                        <h2>{t('Des outils maîtrisés, choisis avec raison.')}</h2>
                        <p className="section__subtitle">
                            {t('Les niveaux indiqués sont volontairement nuancés : « expert » signifie une pratique quotidienne, « amateur » un usage ponctuel et honnête.')}
                        </p>
                    </div>
                    <div className="cvSkillGrid">
                        {Object.entries(groups).map(([category, items]) => (
                            <div className="cvSkillGroup" key={category}>
                                <h3>{category}</h3>
                                <div className="skillGroup__items">
                                    {items.map((skill) => (
                                        <span className="techBadge techBadge--lg" key={skill.id}>
                                            {skill.name}
                                            <em>{skill.level}</em>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {projects.length ? (
                <section className="section section--alt">
                    <div className="container">
                        <div className="sectionHeadRow">
                            <div className="sectionHead">
                                <div className="hero__eyebrow">{t('Réalisations')}</div>
                                <h2>{t('Des projets concrets, documentés.')}</h2>
                            </div>
                            <LocalizedLink href="/projets" className="btn btn--ghost sectionHeadRow__cta">
                                {t('Tous les projets')} <i className="ti ti-arrow-right" aria-hidden="true" />
                            </LocalizedLink>
                        </div>

                        <div className="cvProjectList">
                            {projects.map((project) => (
                                <LocalizedLink
                                    href={`/projets/${project.slug}`}
                                    className="cvProject"
                                    key={project.id}
                                >
                                    <div>
                                        <span>
                                            {project.year || 'Projet'}
                                            {project.tech?.length
                                                ? ` · ${project.tech.slice(0, 3).join(' · ')}`
                                                : ''}
                                        </span>
                                        <strong>{project.title}</strong>
                                        <p>{project.result || project.summary}</p>
                                    </div>
                                    <i className="ti ti-arrow-up-right" aria-hidden="true" />
                                </LocalizedLink>
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}

            <section className="section">
                <div className="container">
                    <ContactCta
                        eyebrow="Prise de contact"
                        title="Vous cherchez un profil Full Stack fiable ?"
                        text="Disponible pour une mission, un renfort d’équipe ou un projet complet. Un appel de 15 minutes suffit pour vérifier l’adéquation."
                    />
                </div>
            </section>
        </PublicLayout>
    );
}
