import LocalizedLink from './LocalizedLink';
import { whatsappLink } from '../lib/contact';
import { useT } from '../lib/i18n';

export default function Footer({ site }) {
    const year = new Date().getFullYear();
    const t = useT();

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
                        <LocalizedLink href="/" className="brand">
                            <span className="brand__mark" aria-hidden="true">
                                <span>JSG</span>
                            </span>
                            <span className="brand__text">
                                <span className="brand__name">{site.brand_name}</span>
                                <span className="brand__tag">{site.brand_tagline}</span>
                            </span>
                        </LocalizedLink>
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
                        <h3>{t('Navigation')}</h3>
                        <LocalizedLink href="/">{t('Accueil')}</LocalizedLink>
                        <LocalizedLink href="/projets">{t('Projets')}</LocalizedLink>
                        <LocalizedLink href="/parcours">{t('Parcours')}</LocalizedLink>
                        <LocalizedLink href="/cv">{t('CV en ligne')}</LocalizedLink>
                        <LocalizedLink href="/#services">{t('Services')}</LocalizedLink>
                        <LocalizedLink href="/#faq">{t('FAQ')}</LocalizedLink>
                        <LocalizedLink href="/mentions-legales">{t('Mentions légales')}</LocalizedLink>
                    </nav>

                    <div className="footer__col">
                        <h3>{t('Expertises')}</h3>
                        <span>{t('Développement web')}</span>
                        <span>{t('Applications mobiles')}</span>
                        <span>{t('Systèmes de gestion')}</span>
                        <span>UI/UX design</span>
                        <span>{t('Intelligence artificielle')}</span>
                        <span>{t('Hébergement & maintenance')}</span>
                    </div>

                    <div className="footer__col">
                        <h3>{t('Contact')}</h3>
                        <a href={`mailto:${site.email}`}>{site.email}</a>
                        <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
                        <a href={`tel:${site.phone_alt.replace(/\s/g, '')}`}>{site.phone_alt}</a>
                        <span>{site.location}</span>
                        {site.cv_url ? (
                            <a href={site.cv_url} target="_blank" rel="noopener noreferrer">
                                {t('Consulter mon CV')}
                            </a>
                        ) : null}
                        <LocalizedLink href="/cv">{t('CV en ligne')}</LocalizedLink>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>
                        © {year} {t('Créé par')} <strong>{site.creator_name}</strong> — {site.creator_title}
                    </p>
                    <p className="footer__note">{site.footer_note}</p>
                </div>
            </div>
        </footer>
    );
}
