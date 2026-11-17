import { useT } from '../lib/i18n';

export default function SectionHead({ eyebrow, title, subtitle, align = 'left', children }) {
    const t = useT();

    return (
        <div className={`sectionHead sectionHead--${align}`}>
            {eyebrow ? <div className="hero__eyebrow">{t(eyebrow)}</div> : null}
            <h2>{t(title)}</h2>
            {subtitle ? <p className="section__subtitle">{t(subtitle)}</p> : null}
            {children}
        </div>
    );
}
