import LocalizedLink from './LocalizedLink';
import { useT } from '../lib/i18n';

export default function ServiceCard({ service, index = 0 }) {
    const t = useT();
    return (
        <article className="serviceCard reveal" style={{ transitionDelay: `${(index % 3) * 60}ms` }}>
            <div className="serviceCard__top">
                <span className="serviceCard__icon">
                    <i className={service.icon || 'ti ti-code'} aria-hidden="true" />
                </span>
                <span className="serviceCard__index">{String(index + 1).padStart(2, '0')}</span>
            </div>

            <h3>{service.name}</h3>
            <p className="serviceCard__summary">{service.summary}</p>

            <div className="serviceCard__price">{service.price_label}</div>

            {service.features?.length ? (
                <ul className="featureList">
                    {service.features.map((feature) => (
                        <li key={feature}>
                            <i className="ti ti-point-filled" aria-hidden="true" />
                            {feature}
                        </li>
                    ))}
                </ul>
            ) : null}

            <LocalizedLink href="/#contact" className="btn btn--ghost btn--small serviceCard__cta">
                {t('Discuter de ce service')}
                <i className="ti ti-arrow-up-right" aria-hidden="true" />
            </LocalizedLink>
        </article>
    );
}
