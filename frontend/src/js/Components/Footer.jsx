import { Link } from '@inertiajs/react';
import { whatsappLink } from '../lib/contact';

export default function Footer({ site }) {
    const year = new Date().getFullYear();

    const socials = [
        { href: site.github, label: 'GitHub', icon: 'ti ti-brand-github' },
        { href: site.linkedin, label: 'LinkedIn', icon: 'ti ti-brand-linkedin' },
        { href: site.facebook, label: 'Facebook', icon: 'ti ti-brand-facebook' },
        { href: site.x, label: 'X (Twitter)', icon: 'ti ti-brand-x' },
        { href: whatsappLink(site.whatsapp), label: 'WhatsApp', icon: 'ti ti-brand-whatsapp' },
    ].filter((item) => item.href);

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <Link href="/" className="brand">
                            <span className="brand__mark" aria-hidden="true">
                                <span>JSG</span>
                            </span>
                            <span className="brand__text">
                                <span className="brand__name">{site.brand_name}</span>
                                <span className="brand__tag">{site.brand_tagline}</span>
                            </span>
                        </Link>
                        <p>
                            Portfolio professionnel de {site.creator_name}. Sites web, applications
                            mobiles et systèmes de gestion conçus avec exigence.
                        </p>
                        <p className="footer__status">
                            <span className="statusDot" aria-hidden="true" />
                            {site.company_status}
                        </p>
                        <div className="footer__socials">
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="socialBtn"
                                    aria-label={social.label}
                                    title={social.label}
                                >
                                    <i className={social.icon} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <nav className="footer__col" aria-label="Navigation de pied de page">
                        <h3>Navigation</h3>
                        <Link href="/">Accueil</Link>
                        <Link href="/projets">Projets</Link>
                        <Link href="/parcours">Parcours</Link>
                        <Link href="/cv">CV en ligne</Link>
                        <Link href="/#services">Services</Link>
                        <Link href="/#faq">FAQ</Link>
                        <Link href="/mentions-legales">Mentions légales</Link>
                    </nav>

                    <div className="footer__col">
                        <h3>Expertises</h3>
                        <span>Développement web</span>
                        <span>Applications mobiles</span>
                        <span>Systèmes de gestion</span>
                        <span>UI/UX design</span>
                        <span>Intelligence artificielle</span>
                        <span>Hébergement & maintenance</span>
                    </div>

                    <div className="footer__col">
                        <h3>Contact</h3>
                        <a href={`mailto:${site.email}`}>{site.email}</a>
                        <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
                        <a href={`tel:${site.phone_alt.replace(/\s/g, '')}`}>{site.phone_alt}</a>
                        <span>{site.location}</span>
                        {site.cv_url ? (
                            <a href={site.cv_url} target="_blank" rel="noopener noreferrer">
                                Consulter mon CV
                            </a>
                        ) : null}
                        <Link href="/cv">CV en ligne</Link>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>
                        © {year} Créé par <strong>{site.creator_name}</strong> — {site.creator_title}
                    </p>
                    <p className="footer__note">{site.footer_note}</p>
                </div>
            </div>
        </footer>
    );
}
