import LocalizedLink from '../Components/LocalizedLink';
import PublicLayout from '../Layouts/PublicLayout';
import { useTimelineDraw } from '../lib/useTimelineDraw';
import { useT } from '../lib/i18n';

const languages = [
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Amateur' },
    { name: 'Yoruba', level: 'Amateur' },
    { name: 'Goun', level: 'Courant' },
];

export default function Journey({ experiences, educations, skills }) {
    const { site } = usePage().props;
    const t = useT();
    useTimelineDraw();

    return (
        <PublicLayout
            title={t('Parcours')}
            description={t('Parcours professionnel, formation et compétences de Gbènakpon Sèkloka Joseph OKE, développeur Full Stack.')}
        >
            <section className="pageHero">
                <div className="container">
                    <div className="hero__eyebrow">{t('Parcours')}</div>
                    <h1>
                        {t('Développeur Full Stack,')}
                        <em>{t(' orienté qualité et clarté.')}</em>
                    </h1>
                    <p className="lead">
                        {t('Plus de trois ans de pratique entre développement web, applications mobiles, DevOps et audits de sécurité. Une formation continue, des projets concrets et une même exigence : livrer vite, proprement, et sans mauvaise surprise en production.')}
                    </p>

                    <div className="journeyStats">
                        <div>
                            <strong>3+</strong>
                            <span>{t('années de pratique')}</span>
                        </div>
                        <div>
                            <strong>18</strong>
                            <span>{t('projets documentés')}</span>
                        </div>
                        <div>
                            <strong>4</strong>
                            <span>{t('langues parlées')}</span>
                        </div>
                        <div>
                            <strong>4</strong>
                            <span>{t('pôles : web, mobile, DevOps & sécurité')}</span>
                        </div>
                    </div>

                    {site.cv_url ? (
                        <a
                            href={site.cv_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--primary"
                            download
                        >
                            Télécharger mon CV <i className="ti ti-download" aria-hidden="true" />
                        </a>
                    ) : null}
                </div>
            </section>

            <section className="section section--alt">
                <div className="container journeyGrid">
                    <div className="journeyBlock">
                        <div className="hero__eyebrow">{t('Expériences')}</div>
                        <h2>{t('Ce que j’ai construit.')}</h2>
                        <div className="timeline">
                            {experiences.map((experience) => (
                                <article className="timelineItem reveal" key={experience.id}>
                                    <span className="timelineItem__period">{experience.period}</span>
                                    <h3>{experience.role}</h3>
                                    <span className="timelineItem__meta">{experience.company}</span>
                                    {experience.description ? (
                                        <ul className="timelineItem__list">
                                            {experience.description.split('\n').map((line) => (
                                                <li key={line}>{line}</li>
                                            ))}
                                        </ul>
                                    ) : null}
                                </article>
                            ))}
                        </div>
                    </div>

                    <div className="journeyBlock">
                        <div className="hero__eyebrow">{t('Formation')}</div>
                        <h2>{t('Ce que j’ai appris.')}</h2>
                        <div className="timeline">
                            {educations.map((education) => (
                                <article className="timelineItem reveal" key={education.id}>
                                    <span className="timelineItem__period">{education.period}</span>
                                    <h3>{education.degree}</h3>
                                    <span className="timelineItem__meta">{education.school}</span>
                                    {education.description ? (
                                        <p className="timelineItem__text">{education.description}</p>
                                    ) : null}
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="hero__eyebrow">{t('Compétences')}</div>
                    <h2>{t('Une boîte à outils choisie avec raison.')}</h2>

                    <div className="skillBoard">
                        {Object.entries(skills).map(([category, items]) => (
                            <div className="skillBoard__group reveal" key={category}>
                                <h3>{category}</h3>
                                <div className="skillBoard__items">
                                    {items.map((skill) => (
                                        <div className="skillRow" key={skill.id}>
                                            <span>{skill.name}</span>
                                            <em>{skill.level}</em>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="languageBlock">
                        <div>
                            <div className="hero__eyebrow">Langues</div>
                            <h2>Communiquer avec précision.</h2>
                        </div>
                        <div className="languageGrid">
                            {languages.map((language) => (
                                <div className="languageCard" key={language.name}>
                                    <strong>{t(language.name)}</strong>
                                    <span>{t(language.level)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section section--alt">
                <div className="container pageCta">
                    <div>
                        <span className="hero__eyebrow">{t('Collaboration')}</span>
                        <h2>{t('Besoin d’un développeur qui comprend le métier ?')}</h2>
                    </div>
                    <LocalizedLink href="/#contact" className="btn btn--primary">
                        {t('Me contacter')} <i className="ti ti-arrow-up-right" aria-hidden="true" />
                    </LocalizedLink>
                </div>
            </section>
        </PublicLayout>
    );
}
