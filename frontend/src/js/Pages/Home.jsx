import { useEffect, useRef, useState } from 'react';
import { usePage } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';
import LocalizedLink from '../Components/LocalizedLink';
import SectionHead from '../Components/SectionHead';
import ServiceCard from '../Components/ServiceCard';
import ProjectCard from '../Components/ProjectCard';
import FaqAccordion from '../Components/FaqAccordion';
import QuoteForm from '../Components/QuoteForm';
import Testimonials from '../Components/Testimonials';
import { whatsappLink } from '../lib/contact';
import { useT } from '../lib/i18n';

const HERO_WORDS = ['Sites vitrines', 'Applications web', 'Boutiques en ligne', 'Interfaces sur mesure'];

function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* Effet machine à écrire sur le titre du héros. */
function useTypewriter(words) {
    const [index, setIndex] = useState(0);
    const [text, setText] = useState(words[0]);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        if (prefersReducedMotion()) {
            return undefined;
        }

        const word = words[index];
        let delay = deleting ? 38 : 95;

        if (!deleting && text === word) {
            delay = 2200;
        } else if (deleting && text === '') {
            delay = 320;
        }

        const timer = window.setTimeout(() => {
            if (!deleting && text === word) {
                setDeleting(true);
            } else if (deleting && text === '') {
                setDeleting(false);
                setIndex((current) => (current + 1) % words.length);
            } else {
                setText(word.slice(0, text.length + (deleting ? -1 : 1)));
            }
        }, delay);

        return () => window.clearTimeout(timer);
    }, [text, deleting, index, words]);

    return text;
}

/* Compteur animé pour les chiffres du héros. */
function CountUp({ value, suffix = '' }) {
    const ref = useRef(null);
    const started = useRef(false);
    const [display, setDisplay] = useState(() => (prefersReducedMotion() ? value : 0));

    useEffect(() => {
        const element = ref.current;
        if (!element || prefersReducedMotion()) {
            setDisplay(value);
            return undefined;
        }

        let frame = 0;

        const run = () => {
            const start = performance.now();
            const duration = 1100;

            const tick = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                setDisplay(Math.round(value * eased));
                if (progress < 1) {
                    frame = requestAnimationFrame(tick);
                }
            };

            frame = requestAnimationFrame(tick);
        };

        if (!('IntersectionObserver' in window)) {
            run();
            return () => cancelAnimationFrame(frame);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting || started.current) {
                        return;
                    }
                    started.current = true;
                    run();
                    observer.disconnect();
                });
            },
            { threshold: 0.4 },
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [value]);

    return (
        <span ref={ref}>
            <span className="sr-only">{value}{suffix}</span>
            <span aria-hidden="true">{display}{suffix}</span>
        </span>
    );
}

/* Frappe du texte « À propos » caractère par caractère, au rythme régulier
   d'un développeur rapide au clavier, déclenchée à l'entrée dans l'écran. */
function AboutText({ text }) {
    const ref = useRef(null);
    const [started, setStarted] = useState(() => prefersReducedMotion());
    const [visibleChars, setVisibleChars] = useState(() => (prefersReducedMotion() ? text.length : 0));

    useEffect(() => {
        if (started) {
            return undefined;
        }

        const element = ref.current;
        if (!element) {
            return undefined;
        }

        if (!('IntersectionObserver' in window)) {
            setStarted(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setStarted(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.25 },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [started]);

    const done = visibleChars >= text.length;

    useEffect(() => {
        if (!started || done) {
            return undefined;
        }

        const char = text[visibleChars] ?? '';
        let delay = 11 + Math.random() * 9;

        if (char === ' ') {
            delay += 6;
        } else if (char === ',' || char === ';' || char === ':') {
            delay += 110;
        } else if (char === '.' || char === '!' || char === '?') {
            delay += 230;
        } else if (char === '\n') {
            delay += 90;
        }

        const timer = window.setTimeout(() => {
            setVisibleChars((current) => Math.min(current + 1, text.length));
        }, delay);

        return () => window.clearTimeout(timer);
    }, [started, done, visibleChars, text]);

    const paragraphs = text.split(/(?:\r?\n){2,}/).filter((paragraph) => paragraph.trim() !== '');
    let searchFrom = 0;
    const parts = paragraphs.map((paragraph) => {
        const start = text.indexOf(paragraph, searchFrom);
        searchFrom = start + paragraph.length;

        return { paragraph, start };
    });

    let activeIndex = 0;
    parts.forEach((part, index) => {
        if (visibleChars >= part.start) {
            activeIndex = index;
        }
    });

    return (
        <div className="aboutProse" ref={ref}>
            {parts.map(({ paragraph, start }, paragraphIndex) => {
                const visibleCount = Math.max(0, Math.min(paragraph.length, visibleChars - start));
                const isCaretHere = started && !done && paragraphIndex === activeIndex;

                return (
                    <p className="aboutParagraph" key={paragraphIndex} aria-label={paragraph}>
                        {paragraph.slice(0, visibleCount)}
                        {isCaretHere ? <span className="aboutCaret" aria-hidden="true" /> : null}
                    </p>
                );
            })}
        </div>
    );
}

/* Portrait à double face : le cadre se retourne tout seul quand une image de
   dos est configurée dans les réglages du site. */
function AboutPortrait({ front, back, name, role }) {
    const canFlip = Boolean(front && back && back !== front);
    const [flipped, setFlipped] = useState(false);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (!canFlip || paused || prefersReducedMotion()) {
            return undefined;
        }

        const timer = window.setInterval(() => {
            setFlipped((current) => !current);
        }, 7000);

        return () => window.clearInterval(timer);
    }, [canFlip, paused]);

    return (
        <div className={`aboutSection__image reveal ${canFlip ? 'aboutSection__image--flip' : ''}`}>
            {canFlip ? (
                <button
                    type="button"
                    className="aboutFlip"
                    onClick={() => setFlipped((current) => !current)}
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                    aria-label={flipped ? 'Afficher la photo de face' : 'Afficher la photo de dos'}
                    aria-pressed={flipped}
                >
                    <span className={`aboutFlip__inner ${flipped ? 'is-flipped' : ''}`}>
                        <span className="aboutFlip__face aboutFlip__face--front">
                            <img
                                src={front}
                                alt={`Portrait de ${name}`}
                                loading="lazy"
                                width="900"
                                height="1100"
                            />
                        </span>
                        <span className="aboutFlip__face aboutFlip__face--back">
                            <img
                                src={back}
                                alt={`Portrait de ${name}, autre vue`}
                                loading="lazy"
                                width="900"
                                height="1100"
                            />
                        </span>
                    </span>
                </button>
            ) : (
                <img
                    src={front}
                    alt={`Portrait de ${name}`}
                    loading="lazy"
                    width="900"
                    height="1100"
                />
            )}
            <div className="aboutSection__caption">
                <strong>{name}</strong>
                <span>{role}</span>
            </div>
        </div>
    );
}

/* Bandeau défilant des spécialités. */
function SpecialtyMarquee({ services }) {
    const t = useT();
    const labels = services.length
        ? services.map((service) => service.name)
        : ['Sites vitrines', 'Applications web', 'Boutiques en ligne', 'Interfaces sur mesure'];

    const group = (key) => (
        <div className="marquee__group" key={key}>
            {labels.map((label, index) => (
                <span className="marquee__item" key={`${label}-${index}`}>
                    {label}
                </span>
            ))}
        </div>
    );

    return (
        <div className="marquee">
            <p className="sr-only">{t('Spécialités')} : {labels.join(', ')}.</p>
            <div className="marquee__track" aria-hidden="true">
                {group('a')}
                {group('b')}
            </div>
        </div>
    );
}

function OrbitVisual({ settings, projectCount }) {
    const visualRef = useRef(null);
    const t = useT();

    const handleMove = (event) => {
        const element = visualRef.current;
        if (!element || prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) {
            return;
        }

        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        element.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
        element.style.setProperty('--tilt-y', `${(x * 7).toFixed(2)}deg`);
        element.style.setProperty('--para-x', `${(x * 9).toFixed(2)}px`);
        element.style.setProperty('--para-y', `${(y * 9).toFixed(2)}px`);
    };

    const handleLeave = () => {
        const element = visualRef.current;
        if (!element) {
            return;
        }

        element.style.setProperty('--tilt-x', '0deg');
        element.style.setProperty('--tilt-y', '0deg');
        element.style.setProperty('--para-x', '0px');
        element.style.setProperty('--para-y', '0px');
    };

    return (
        <div className="heroVisual" ref={visualRef} onPointerMove={handleMove} onPointerLeave={handleLeave}>
            <div className="heroVisual__card">
                <div className="heroVisual__badge">
                    <span className="statusDot" aria-hidden="true" />
                    Portfolio · {settings.location}
                </div>

                <svg
                    className="heroVisual__wireframe"
                    viewBox="0 0 200 200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.7"
                    aria-hidden="true"
                >
                    <circle cx="100" cy="100" r="82" />
                    <ellipse cx="100" cy="100" rx="82" ry="30" />
                    <ellipse cx="100" cy="100" rx="82" ry="56" />
                    <ellipse cx="100" cy="100" rx="30" ry="82" />
                    <ellipse cx="100" cy="100" rx="56" ry="82" />
                    <circle cx="100" cy="100" r="3" fill="currentColor" stroke="none" />
                </svg>

                <div className="heroVisual__monogram" aria-hidden="true">
                    <span className="heroVisual__monogramHalo" />
                    <span className="heroVisual__monogramWord">
                        {'JSG'.split('').map((letter, index) => (
                            <span
                                className="heroVisual__monogramLetter"
                                style={{ '--letter-delay': `${0.15 + index * 0.13}s` }}
                                key={`${letter}-${index}`}
                            >
                                {letter}
                            </span>
                        ))}
                    </span>
                </div>

                <div className="heroVisual__stats">
                    <div className="heroVisual__stat">
                        <strong>
                            <CountUp value={3} suffix="+" />
                        </strong>
                        <span>{t('Années de pratique')}</span>
                    </div>
                    <div className="heroVisual__stat">
                        <strong>
                            <CountUp value={projectCount} />
                        </strong>
                        <span>{t('Projets documentés')}</span>
                    </div>
                </div>
            </div>

            <div className="heroTariffs">
                <div className="heroTariffs__title">{t('Tarifs indicatifs')}</div>
                <div className="heroTariffs__row">
                    <span>{t('Site vitrine')}</span>
                    <strong>{t('dès 150 000 F')}</strong>
                </div>
                <div className="heroTariffs__row">
                    <span>{t('Site d’entreprise')}</span>
                    <strong>{t('dès 350 000 F')}</strong>
                </div>
                <div className="heroTariffs__row">
                    <span>{t('Application sur mesure')}</span>
                    <strong>{t('dès 800 000 F')}</strong>
                </div>
                <div className="heroTariffs__footer">{t('Devis gratuit et sans engagement')}</div>
            </div>
        </div>
    );
}

export default function Home({
    services,
    projects,
    testimonials,
    faqs,
    steps,
    experiences,
    educations,
    skills,
}) {
    const { site } = usePage().props;
    const t = useT();
    const [allServices, setAllServices] = useState(false);
    const typed = useTypewriter(HERO_WORDS.map(t));
    const featured = projects.slice(0, 6);
    const verifiedProjects = projects.filter((project) => project.demo_url || project.github_url).length;
    const completeCases = projects.filter(
        (project) => project.problem && project.solution && project.result,
    ).length;
    const completeRate = projects.length ? Math.round((completeCases / projects.length) * 100) : 0;
    const whatsapp = whatsappLink(site.whatsapp);
    const skillGroups = skills.reduce((groups, skill) => {
        groups[skill.category] = groups[skill.category] || [];
        groups[skill.category].push(skill);
        return groups;
    }, {});

    return (
        <PublicLayout>
            {/* ---------- Hero ---------- */}
            <section className="hero">
                <div className="container hero__inner">
                    <div className="hero__content">
                        {site.availability_text ? (
                            <div className="availabilityBadge">
                                <span className="availabilityBadge__main">
                                    <span className="availabilityBadge__dot" aria-hidden="true" />
                                    <span>{t(site.availability_text)}</span>
                                </span>
                                {site.booking_url ? (
                                    <a href={site.booking_url} target="_blank" rel="noopener noreferrer">
                                        {t('Réserver')}
                                    </a>
                                ) : null}
                            </div>
                        ) : null}
                        <div className="hero__eyebrow">{t(site.hero_eyebrow)}</div>
                        <h1>
                            {t('Une architecture numérique')}
                            <em>{t(' pensée pour durer.')}</em>
                        </h1>

                        <p className="heroTyped">
                            <span className="heroTyped__word" aria-hidden="true">
                                {typed}
                                <span className="typeCaret" />
                            </span>
                            <span className="sr-only">
                                {t('Spécialités : sites vitrines, applications web, boutiques en ligne, interfaces sur mesure.')}
                            </span>
                        </p>

                        <p className="lead">{t(site.hero_lead)}</p>

                        <div className="hero__cta">
                            <LocalizedLink href="/#contact" className="btn btn--primary">
                                {t('Démarrer un projet')} <i className="ti ti-arrow-up-right" aria-hidden="true" />
                            </LocalizedLink>
                            {site.booking_url ? (
                                <a
                                    href={site.booking_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn--ghost"
                                >
                                    {t('Réserver un appel de 15 min')}
                                    <i className="ti ti-calendar-event" aria-hidden="true" />
                                </a>
                            ) : null}
                            <LocalizedLink href="/projets" className="btn btn--link">
                                {t('Voir les réalisations')} <i className="ti ti-arrow-right" aria-hidden="true" />
                            </LocalizedLink>
                        </div>

                        <div className="hero__badges">
                            <span className="pill">{t('Portfolio vérifiable')}</span>
                            <span className="pill">{t('Accompagnement complet')}</span>
                            <span className="pill">{t('Livraison maîtrisée')}</span>
                        </div>

                        <div className="hero__mini">
                            <span>
                                <i className="ti ti-shield-check" aria-hidden="true" /> {t('Sécurité éprouvée')}
                            </span>
                            <span>
                                <i className="ti ti-palette" aria-hidden="true" /> {t('Design soigné')}
                            </span>
                            <span>
                                <i className="ti ti-cash" aria-hidden="true" /> {t('Tarification transparente')}
                            </span>
                        </div>
                    </div>

                    <OrbitVisual settings={site} projectCount={projects.length} />
                </div>
            </section>

            <SpecialtyMarquee services={services} />

            {/* ---------- Philosophie ---------- */}
            <section className="section section--tight">
                <div className="container">
                    <div className="trustGrid">
                        <article className="trustCard reveal">
                            <span className="trustCard__num">01</span>
                            <h3>{t('Une image professionnelle')}</h3>
                            <p>{t('Un environnement digital propre, moderne et crédible pour renforcer la confiance de vos clients dès le premier regard.')}</p>
                        </article>
                        <article className="trustCard reveal">
                            <span className="trustCard__num">02</span>
                            <h3>{t('Un partenaire sérieux')}</h3>
                            <p>{t('Des solutions adaptées à votre activité, avec un accompagnement clair de la conception jusqu’au lancement.')}</p>
                        </article>
                        <article className="trustCard reveal">
                            <span className="trustCard__num">03</span>
                            <h3>{t('Des résultats concrets')}</h3>
                            <p>{t('Des sites rapides, des applications performantes et des interfaces pensées pour convertir et fidéliser votre audience.')}</p>
                        </article>
                    </div>
                </div>
            </section>

            {/* ---------- Preuves ---------- */}
            <section className="section section--tight">
                <div className="container">
                    <div className="proofIntro">
                        <div>
                            <div className="hero__eyebrow">{t('Preuves')}</div>
                            <h2>{t('Des projets vérifiables, pas des promesses.')}</h2>
                        </div>
                        <p>
                            {t('Chaque étude de cas expose le problème, la solution et le résultat. Les démonstrations et le code source sont liés lorsqu’ils sont publics — sans résultat inventé.')}
                        </p>
                    </div>

                    <div className="proofGrid">
                        <div className="proofCard reveal">
                            <strong>
                                <CountUp value={projects.length} />
                            </strong>
                            <span>{t('projets documentés')}</span>
                        </div>
                        <div className="proofCard reveal">
                            <strong>
                                <CountUp value={verifiedProjects} />
                            </strong>
                            <span>{t('avec démo ou code source public')}</span>
                        </div>
                        <div className="proofCard reveal">
                            <strong>
                                <CountUp value={completeRate} suffix="%" />
                            </strong>
                            <span>{t('des études de cas complètes')}</span>
                        </div>
                        <div className="proofCard reveal">
                            <strong>
                                <CountUp value={services.length} />
                            </strong>
                            <span>{t('offres cadrées et chiffrées')}</span>
                        </div>
                    </div>

                    <div className="proofFoot">
                        <span>
                            <i className="ti ti-shield-check" aria-hidden="true" /> {t('Sécurité et sauvegardes')}
                        </span>
                        <span>
                            <i className="ti ti-git-branch" aria-hidden="true" /> {t('Versionnage et documentation')}
                        </span>
                        <span>
                            <i className="ti ti-clock-hour-4" aria-hidden="true" /> {t('Réponse sous 24 h ouvrées')}
                        </span>
                    </div>
                </div>
            </section>

            {/* ---------- À propos ---------- */}
            <section className="section section--alt" id="apropos">
                <div className="container aboutSection">
                    <AboutPortrait
                        front={site.about_image}
                        back={site.about_image_back}
                        name={site.creator_name}
                        role={site.creator_title}
                    />

                    <div className="aboutSection__content reveal">
                        <div className="hero__eyebrow">{t('À propos')}</div>
                        <h2>{site.about_title}</h2>
                        <AboutText text={site.about_text} />

                        <div className="aboutMeta">
                            <div>
                                <span>{t('Localisation')}</span>
                                <strong>{site.location}</strong>
                            </div>
                            <div>
                                <span>{t('Spécialité')}</span>
                                <strong>{t('Full Stack · Web & Mobile')}</strong>
                            </div>
                            <div>
                                <span>{t('Langues')}</span>
                                <strong>{t('Français · Anglais · Yoruba · Goun')}</strong>
                            </div>
                        </div>

                        <div className="about__socials">
                            {[
                                { href: site.github, icon: 'ti-brand-github', label: 'GitHub' },
                                { href: site.linkedin, icon: 'ti-brand-linkedin', label: 'LinkedIn' },
                                { href: site.facebook, icon: 'ti-brand-facebook', label: 'Facebook' },
                                { href: site.x, icon: 'ti-brand-x', label: 'X' },
                            ]
                                .filter((social) => social.href)
                                .map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="socialBtn"
                                        aria-label={social.label}
                                        title={social.label}
                                    >
                                        <i className={`ti ${social.icon}`} aria-hidden="true" />
                                    </a>
                                ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ---------- Services ---------- */}
            <section className="section" id="services">
                <div className="container">
                    <SectionHead
                        eyebrow="Services & tarifs"
                        title="Des offres claires, du site vitrine au système sur mesure."
                        subtitle="Chaque projet est chiffré selon son périmètre réel. Les fourchettes ci-dessous donnent un repère ; le devis final est établi après un échange."
                    />

                    <div className={`serviceGrid ${allServices ? 'is-expanded' : ''}`}>
                        {services.map((service, index) => (
                            <ServiceCard key={service.id} service={service} index={index} />
                        ))}
                    </div>

                    {services.length > 3 ? (
                        <div className="serviceMoreWrap">
                            <button
                                type="button"
                                className="btn btn--ghost btn--small serviceMore"
                                onClick={() => setAllServices((value) => !value)}
                            >
                                <i className={`ti ${allServices ? 'ti-chevron-up' : 'ti-chevron-down'}`} aria-hidden="true" />
                                {t(allServices ? 'Voir moins de services' : 'Voir tous les services')}
                            </button>
                        </div>
                    ) : null}

                    <p className="pricingNote">
                        <i className="ti ti-info-circle" aria-hidden="true" />
                        {t('Les tarifs sont indicatifs et exprimés en FCFA. Le paiement se fait généralement en trois étapes : 40 % au lancement, 30 % à la validation de la maquette, 30 % à la mise en ligne.')}
                    </p>
                </div>
            </section>

            {/* ---------- Projets ---------- */}
            <section className="section section--alt" id="realisations">
                <div className="container">
                    <div className="sectionHeadRow">
                        <SectionHead
                            eyebrow="Réalisations"
                            title="Des projets qui parlent d’eux-mêmes."
                            subtitle="Applications de gestion, plateformes web et applications mobiles, documentées avec leurs objectifs et leurs résultats."
                        />
                        <LocalizedLink href="/projets" className="btn btn--ghost sectionHeadRow__cta">
                            {t('Tous les projets')} <i className="ti ti-arrow-right" aria-hidden="true" />
                        </LocalizedLink>
                    </div>

                    <div className="projectGrid">
                        {featured.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- Process ---------- */}
            <section className="section">
                <div className="container">
                    <SectionHead
                        eyebrow="Méthode"
                        title="Un processus simple, sans zone d’ombre."
                        subtitle="Quatre étapes pour transformer une idée en produit numérique fiable."
                    />

                    <div className="processGrid">
                        {steps.map((step, index) => (
                            <article className="processCard reveal" key={step.id}>
                                <span className="processCard__step">{String(index + 1).padStart(2, '0')}</span>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- Parcours ---------- */}
            <section className="section section--alt" id="parcours">
                <div className="container journeyTeaser">
                    <div className="journeyTeaser__col">
                        <div className="hero__eyebrow">{t('Expériences')}</div>
                        <h2>{t('Un parcours nourri par la pratique.')}</h2>
                        <div className="timeline timeline--compact">
                            {experiences.map((experience) => (
                                <article className="timelineItem" key={experience.id}>
                                    <span className="timelineItem__period">{experience.period}</span>
                                    <h3>{experience.role}</h3>
                                    <span className="timelineItem__meta">{experience.company}</span>
                                </article>
                            ))}
                        </div>
                        <LocalizedLink href="/parcours" className="btn btn--link">
                            {t('Voir le parcours complet')} <i className="ti ti-arrow-right" aria-hidden="true" />
                        </LocalizedLink>
                    </div>

                    <div className="journeyTeaser__col">
                        <div className="hero__eyebrow">{t('Compétences')}</div>
                        <h2>{t('Des outils maîtrisés, choisis avec raison.')}</h2>
                        <div className="skillGroups">
                            {Object.entries(skillGroups).map(([category, items]) => (
                                <div className="skillGroup" key={category}>
                                    <span className="skillGroup__title">{category}</span>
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
                </div>
            </section>

            {/* ---------- Éducation (bandeau) ---------- */}
            <section className="section section--tight">
                <div className="container">
                    <div className="eduStrip reveal">
                        <div>
                            <span className="hero__eyebrow">{t('Formation')}</span>
                            <h2>{t('Apprendre en continu, livrer avec rigueur.')}</h2>
                        </div>
                        <div className="eduStrip__items">
                            {educations.map((education) => (
                                <div className="eduStrip__item" key={education.id}>
                                    <span>{education.period}</span>
                                    <strong>{education.degree}</strong>
                                    <em>{education.school}</em>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {testimonials?.length ? (
                <section className="section">
                    <div className="container">
                        <SectionHead
                            eyebrow="Retours de projets"
                            title="Ce que disent les projets."
                            subtitle="Résultats livrés sur des réalisations concrètes, sans résultat inventé."
                            align="center"
                        />
                        <Testimonials testimonials={testimonials} />
                    </div>
                </section>
            ) : null}

            {/* ---------- FAQ ---------- */}
            <section className="section section--alt" id="faq">
                <div className="container">
                    <SectionHead
                        eyebrow="Questions fréquentes"
                        title={t('Tout ce qu’il faut savoir avant de démarrer.')}
                        align="center"
                    />
                    <FaqAccordion faqs={faqs} />
                </div>
            </section>

            {/* ---------- Contact ---------- */}
            <section className="section contactSection" id="contact">
                <div className="container contactSection__grid">
                    <div className="contactSection__intro">
                        <div className="hero__eyebrow">{t('Contact')}</div>
                        <h2>{t('Parlons de votre projet.')}</h2>
                        <p className="lead">
                            {t('Décrivez votre besoin en quelques lignes. Je vous réponds sous 24 h ouvrées avec une première lecture et, si possible, une estimation.')}
                        </p>

                        <div className="quickContact">
                            {site.booking_url ? (
                                <a
                                    href={site.booking_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn--primary"
                                >
                                    {t('Réserver un appel de 15 min')}
                                    <i className="ti ti-calendar-event" aria-hidden="true" />
                                </a>
                            ) : null}
                            {whatsapp ? (
                                <a
                                    href={whatsapp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn--ghost"
                                >
                                    <i className="ti ti-brand-whatsapp" aria-hidden="true" />
                                    WhatsApp
                                </a>
                            ) : null}
                            <span className="quickContact__promise">
                                <i className="ti ti-clock-hour-4" aria-hidden="true" />
                                {t('Réponse sous 24 h')}
                            </span>
                        </div>

                        <div className="contactList">
                            <a href={`mailto:${site.email}`} className="contactList__item">
                                <span className="contactList__icon">
                                    <i className="ti ti-mail" aria-hidden="true" />
                                </span>
                                <span>
                                    <em>{t('E-mail')}</em>
                                    <strong>{site.email}</strong>
                                </span>
                            </a>
                            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="contactList__item">
                                <span className="contactList__icon">
                                    <i className="ti ti-phone" aria-hidden="true" />
                                </span>
                                <span>
                                    <em>{t('Téléphone')}</em>
                                    <strong>{site.phone}</strong>
                                </span>
                            </a>
                            <a
                                href={whatsappLink(site.whatsapp)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contactList__item"
                            >
                                <span className="contactList__icon">
                                    <i className="ti ti-brand-whatsapp" aria-hidden="true" />
                                </span>
                                <span>
                                    <em>WhatsApp</em>
                                    <strong>{site.phone_alt}</strong>
                                </span>
                            </a>
                            <div className="contactList__item">
                                <span className="contactList__icon">
                                    <i className="ti ti-map-pin" aria-hidden="true" />
                                </span>
                                <span>
                                    <em>{t('Localisation')}</em>
                                    <strong>{site.location}</strong>
                                </span>
                            </div>
                        </div>

                        <div className="contactNotice">
                            <i className="ti ti-briefcase" aria-hidden="true" />
                            <p>{site.company_status}</p>
                        </div>
                    </div>

                    <div className="contactSection__form">
                        <QuoteForm services={services} />
                    </div>
                </div>
            </section>

        </PublicLayout>
    );
}
