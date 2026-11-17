import WordReveal from './WordReveal';

export default function SectionHead({ eyebrow, title, subtitle, align = 'left', children }) {
    return (
        <div className={`sectionHead sectionHead--${align}`}>
            {eyebrow ? <div className="hero__eyebrow">{eyebrow}</div> : null}
            <WordReveal as="h2" text={title} />
            {subtitle ? <p className="section__subtitle">{subtitle}</p> : null}
            {children}
        </div>
    );
}
