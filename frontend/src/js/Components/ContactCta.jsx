import { usePage } from '@inertiajs/react';
import LocalizedLink from './LocalizedLink';
import { whatsappLink } from '../lib/contact';
import { useT } from '../lib/i18n';

export default function ContactCta({
    eyebrow = 'Contact',
    title = 'Parlons de votre projet.',
    text,
    showQuote = true,
}) {
    const { site } = usePage().props;
    const t = useT();
    const whatsapp = whatsappLink(site.whatsapp);

    return (
        <div className="contactCta reveal">
            <div className="contactCta__copy">
                <span className="hero__eyebrow">{t(eyebrow)}</span>
                <h2>{t(title)}</h2>
                <p>
                    {text
                        ? t(text)
                        : t('Un échange clair, un devis détaillé et une réponse sous 24 h ouvrées. Choisissez le canal qui vous convient.')}
                </p>
                <span className="contactCta__promise">
                    <i className="ti ti-clock-hour-4" aria-hidden="true" />
                    {t('Réponse sous 24 h ouvrées')}
                </span>
            </div>

            <div className="contactCta__actions">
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
                ) : showQuote ? (
                    <LocalizedLink href="/#contact" className="btn btn--primary">
                        {t('Démarrer un projet')}
                        <i className="ti ti-arrow-up-right" aria-hidden="true" />
                    </LocalizedLink>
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

                <a href={`mailto:${site.email}`} className="btn btn--link">
                    {t('Écrire un e-mail')}
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                </a>
            </div>
        </div>
    );
}
