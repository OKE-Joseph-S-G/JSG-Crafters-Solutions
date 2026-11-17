import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion() {
    return (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

/** Révèle un titre mot par mot lorsqu'il entre dans l'écran. */
export default function WordReveal({ text, as: Tag = 'span', className = '', step = 55 }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(() => prefersReducedMotion());

    useEffect(() => {
        if (visible) {
            return;
        }

        const node = ref.current;

        if (!node || !('IntersectionObserver' in window)) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [visible]);

    const words = String(text || '').split(/\s+/).filter(Boolean);

    return (
        <Tag ref={ref} className={`wordReveal ${visible ? 'is-in' : ''} ${className}`.trim()}>
            {words.map((word, position) => (
                <span
                    className="wordReveal__word"
                    key={`${word}-${position}`}
                    style={{ transitionDelay: `${position * step}ms` }}
                >
                    {word}
                    {position < words.length - 1 ? '\u00A0' : ''}
                </span>
            ))}
        </Tag>
    );
}
