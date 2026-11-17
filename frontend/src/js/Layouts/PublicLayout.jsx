import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import WhatsAppButton from '../Components/WhatsAppButton';
import FlashMessages from '../Components/FlashMessages';
import { useScrollProgress, useButtonHalo } from '../lib/useUiEffects';

function useReveal() {
    const { url } = usePage();

    useEffect(() => {
        const seen = new WeakSet();

        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
        );

        const observeNew = () => {
            document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
                if (!seen.has(el)) {
                    seen.add(el);
                    observer.observe(el);
                }
            });
        };

        observeNew();

        // Les cartes peuvent être recréées après un filtrage : on surveille
        // l'ajout de nouveaux nœuds pour les révéler aussi.
        const mutations = new MutationObserver(observeNew);
        mutations.observe(document.body, { childList: true, subtree: true });

        return () => {
            mutations.disconnect();
            observer.disconnect();
        };
    }, [url]);
}

export default function PublicLayout({ children, title, description, image, type = 'website' }) {
    const { site, auth } = usePage().props;
    const { url } = usePage();
    useReveal();
    useScrollProgress();
    useButtonHalo();

    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const path = (url || '/').split('?')[0] || '/';
    const canonical = `${origin}${path}`;
    const rawImage = image || site.about_image || '/images/about_me.jpg';
    const socialImage = /^https?:\/\//.test(rawImage)
        ? rawImage
        : `${origin}${rawImage.startsWith('/') ? '' : '/'}${rawImage}`;

    return (
        <div className="site">
            <div className="scrollProgress" aria-hidden="true" />

            <Head>
                <title>{title ? `${title} — ${site.brand_name}` : site.seo_title}</title>
                <meta head-key="description" name="description" content={description || site.seo_description} />
                <link head-key="canonical" rel="canonical" href={canonical} />
                <meta head-key="og:title" property="og:title" content={title || site.seo_title} />
                <meta head-key="og:description" property="og:description" content={description || site.seo_description} />
                <meta head-key="og:type" property="og:type" content={type} />
                <meta head-key="og:url" property="og:url" content={canonical} />
                <meta head-key="og:site_name" property="og:site_name" content={site.brand_name} />
                <meta head-key="og:locale" property="og:locale" content="fr_FR" />
                <meta head-key="og:image" property="og:image" content={socialImage} />
                <meta head-key="og:image:alt" property="og:image:alt" content={`${site.creator_name} — ${site.brand_name}`} />
                <meta head-key="twitter:card" name="twitter:card" content="summary_large_image" />
                <meta head-key="twitter:title" name="twitter:title" content={title || site.seo_title} />
                <meta head-key="twitter:description" name="twitter:description" content={description || site.seo_description} />
                <meta head-key="twitter:image" name="twitter:image" content={socialImage} />
            </Head>

            <div className="grainOverlay" aria-hidden="true" />
            <Header site={site} auth={auth} />
            <main id="contenu" className="siteMain">{children}</main>
            <Footer site={site} />
            <WhatsAppButton number={site.whatsapp} />
            <FlashMessages />
        </div>
    );
}

export function PublicLink({ href, children, ...props }) {
    return (
        <Link href={href} {...props}>
            {children}
        </Link>
    );
}
