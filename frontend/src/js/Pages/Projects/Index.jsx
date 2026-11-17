import { useMemo, useState } from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import ProjectCard from '../../Components/ProjectCard';
import ContactCta from '../../Components/ContactCta';
import { projectCategories } from '../../lib/projectCategories';
import { useT } from '../../lib/i18n';

const filters = [
    { value: 'all', label: 'Tous les projets' },
    ...projectCategories,
];

export default function ProjectsIndex({ projects }) {
    const [filter, setFilter] = useState('all');
    const t = useT();

    const visible = useMemo(
        () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
        [filter, projects],
    );

    return (
        <PublicLayout
            title={t('Projets')}
            description={t('Études de cas : plateformes web, systèmes de gestion, applications mobiles et outils desktop réalisés par Gbènakpon Sèkloka Joseph OKE.')}
        >
            <section className="pageHero">
                <div className="container">
                    <div className="hero__eyebrow">{t('Réalisations')}</div>
                    <h1>
                        {t('Des projets concrets,')}
                        <em>{t(' documentés avec honnêteté.')}</em>
                    </h1>
                    <p className="lead">
                        {t('Chaque étude de cas présente le problème, la solution mise en place et le résultat observé. Les technologies indiquées sont celles réellement utilisées.')}
                    </p>

                    <div className="filterBar" role="group" aria-label="Filtrer les projets">
                        {filters.map((item) => (
                            <button
                                key={item.value}
                                type="button"
                                className={`filterBar__btn ${filter === item.value ? 'is-active' : ''}`}
                                aria-pressed={filter === item.value}
                                onClick={() => setFilter(item.value)}
                            >
                                {t(item.label)}
                                <span>
                                    {item.value === 'all'
                                        ? projects.length
                                        : projects.filter((project) => project.category === item.value).length}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section--alt">
                <div className="container">
                    {visible.length ? (
                        <div className="projectGrid">
                            {visible.map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index} />
                            ))}
                        </div>
                    ) : (
                        <p className="emptyState">{t('Aucun projet dans cette catégorie pour le moment.')}</p>
                    )}

                    <ContactCta
                        eyebrow="Un projet en tête ?"
                        title="Construisons quelque chose de solide."
                        text="Un appel de 15 minutes suffit souvent à cadrer le besoin. Vous repartez avec une première lecture technique et un ordre de grandeur budgétaire."
                    />
                </div>
            </section>
        </PublicLayout>
    );
}
