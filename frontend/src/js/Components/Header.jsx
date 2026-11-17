import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import LocalizedLink from './LocalizedLink';
import { localizedPath, useT } from '../lib/i18n';

const links = [
    { href: '/', label: 'Accueil' },
    { href: '/projets', label: 'Projets' },
    { href: '/parcours', label: 'Parcours' },
    { href: '/cv', label: 'CV' },
    { href: '/#services', label: 'Services' },
    { href: '/#contact', label: 'Contact' },
];

export default function Header({ site, auth }) {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { url } = usePage();
    const { locale } = usePage().props;
    const t = useT();

    useEffect(() => {
        setOpen(false);
    }, [url]);

    useEffect(() => {
        document.body.classList.toggle('nav-open', open);
        return () => document.body.classList.remove('nav-open');
    }, [open]);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            setScrolled(window.scrollY > 18);
        };

        const onScroll = () => {
            if (!frame) {
                frame = requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    const currentPath = url.split('?')[0];
    const languageLinks = [
        { code: 'fr', label: 'FR', href: localizedPath(currentPath, 'fr') },
        { code: 'en', label: 'EN', href: localizedPath(currentPath, 'en') },
    ];

    const switcher = (
        <div className="langSwitch" role="group" aria-label="Language">
            {languageLinks.map((item) => (
                <Link
                    key={item.code}
                    href={item.href}
                    className={locale === item.code ? 'is-active' : ''}
                    aria-current={locale === item.code}
                >
                    {item.label}
                </Link>
            ))}
        </div>
    );

    return (
        <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
            <div className="container topbar__inner">
                <LocalizedLink href="/" className="brand" aria-label={`${site.brand_name} — ${t('Accueil')}`}>
                    <span className="brand__mark" aria-hidden="true">
                        <span>JSG</span>
                    </span>
                    <span className="brand__text">
                        <span className="brand__name">{site.brand_name}</span>
                        <span className="brand__tag">{site.brand_tagline}</span>
                    </span>
                </LocalizedLink>

                <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Navigation principale">
                    {links.map((link) => (
                        <LocalizedLink key={link.href} href={link.href} className="nav__link">
                            {t(link.label)}
                        </LocalizedLink>
                    ))}
                    {auth?.user ? (
                        <Link href="/admin" className="nav__link nav__link--admin">
                            Administration
                        </Link>
                    ) : null}
                </nav>

                <div className="topbar__actions">
                    {site.booking_url ? (
                        <a
                            href={site.booking_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--primary btn--small topbar__cta"
                        >
                            {t('Réserver un appel')}
                        </a>
                    ) : (
                        <LocalizedLink href="/#contact" className="btn btn--primary btn--small topbar__cta">
                            {t('Demander un devis')}
                        </LocalizedLink>
                    )}
                    {switcher}
                    <ThemeToggle />
                    <button
                        type="button"
                        className={`burger ${open ? 'is-open' : ''}`}
                        aria-expanded={open}
                        aria-controls="navigation-mobile"
                        aria-label={open ? t('Fermer le menu') : t('Ouvrir le menu')}
                        onClick={() => setOpen((value) => !value)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>

            <div id="navigation-mobile" className={`mobilePanel ${open ? 'is-open' : ''}`}>
                {links.map((link) => (
                    <LocalizedLink key={link.href} href={link.href} className="mobilePanel__link">
                        {t(link.label)}
                    </LocalizedLink>
                ))}
                {auth?.user ? (
                    <Link href="/admin" className="mobilePanel__link mobilePanel__link--admin">
                        Administration
                    </Link>
                ) : null}
                <div className="mobilePanel__lang">{switcher}</div>
                {site.booking_url ? (
                    <a
                        href={site.booking_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary mobilePanel__cta"
                    >
                        {t('Réserver un appel')}
                    </a>
                ) : (
                    <LocalizedLink href="/#contact" className="btn btn--primary mobilePanel__cta">
                        {t('Demander un devis')}
                    </LocalizedLink>
                )}
            </div>
        </header>
    );
}
