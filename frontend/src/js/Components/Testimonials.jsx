import { useEffect, useRef, useState } from 'react';
import { useT } from '../lib/i18n';

const ROTATION_MS = 6500;

function prefersReducedMotion() {
    return (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

function Author({ testimonial }) {
    return (
        <div className="testimonialCard__author">
            {testimonial.avatar_url ? (
                <img
                    className="testimonialCard__avatar"
                    src={testimonial.avatar_url}
                    alt=""
                    loading="lazy"
                />
            ) : (
                <span className="testimonialCard__avatar testimonialCard__avatar--initials">
                    {testimonial.initials}
                </span>
            )}
            <div className="testimonialCard__info">
                <strong>{testimonial.name}</strong>
                <span>{[testimonial.role, testimonial.company].filter(Boolean).join(' · ')}</span>
            </div>
        </div>
    );
}

export default function Testimonials({ testimonials = [] }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const t = useT();
    const [desktop, setDesktop] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(min-width: 961px)').matches,
    );
    const viewportRef = useRef(null);
    const indexRef = useRef(0);
    const syncTimer = useRef(0);
    const touchTimer = useRef(0);

    useEffect(() => {
        indexRef.current = index;
    }, [index]);

    useEffect(() => {
        const query = window.matchMedia('(min-width: 961px)');
        const onChange = (event) => setDesktop(event.matches);

        if (query.addEventListener) {
            query.addEventListener('change', onChange);
        } else {
            query.addListener(onChange);
        }

        return () => {
            if (query.removeEventListener) {
                query.removeEventListener('change', onChange);
            } else {
                query.removeListener(onChange);
            }
        };
    }, []);

    const scrollToCard = (position) => {
        const viewport = viewportRef.current;
        const card = viewport?.querySelectorAll('.testimonialCard')[position];

        if (!viewport || !card) {
            return;
        }

        const viewportRect = viewport.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const padding = parseFloat(window.getComputedStyle(viewport).paddingLeft) || 0;

        viewport.scrollTo({
            left: viewport.scrollLeft + cardRect.left - viewportRect.left - padding,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
    };

    // Desktop : la piste entière se décale.
    useEffect(() => {
        if (!desktop || paused || testimonials.length < 2 || prefersReducedMotion()) {
            return;
        }

        const timer = window.setInterval(() => {
            setIndex((current) => (current + 1) % testimonials.length);
        }, ROTATION_MS);

        return () => window.clearInterval(timer);
    }, [desktop, paused, testimonials.length, index]);

    // Mobile : le conteneur défile automatiquement vers la carte suivante.
    useEffect(() => {
        if (desktop || paused || testimonials.length < 2 || prefersReducedMotion()) {
            return;
        }

        scrollToCard(index);

        const timer = window.setInterval(() => {
            const next = (indexRef.current + 1) % testimonials.length;
            indexRef.current = next;
            setIndex(next);
            scrollToCard(next);
        }, ROTATION_MS);

        return () => window.clearInterval(timer);
    }, [desktop, paused, testimonials.length]);

    const goTo = (next) => {
        setIndex(((next % testimonials.length) + testimonials.length) % testimonials.length);
    };

    const handleScroll = () => {
        if (desktop || !viewportRef.current) {
            return;
        }

        window.clearTimeout(syncTimer.current);
        syncTimer.current = window.setTimeout(() => {
            const viewport = viewportRef.current;

            if (!viewport) {
                return;
            }

            const center = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
            let closest = 0;
            let distance = Infinity;

            viewport.querySelectorAll('.testimonialCard').forEach((card, position) => {
                const rect = card.getBoundingClientRect();
                const current = Math.abs((rect.left + rect.right) / 2 - center);

                if (current < distance) {
                    distance = current;
                    closest = position;
                }
            });

            indexRef.current = closest;
            setIndex(closest);
        }, 180);
    };

    const pauseForTouch = () => {
        window.clearTimeout(touchTimer.current);
        setPaused(true);
    };

    const resumeAfterTouch = () => {
        window.clearTimeout(touchTimer.current);
        touchTimer.current = window.setTimeout(() => setPaused(false), 1200);
    };

    useEffect(
        () => () => {
            window.clearTimeout(syncTimer.current);
            window.clearTimeout(touchTimer.current);
        },
        [],
    );

    return (
        <div
            className="testimonialsCarousel"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setPaused(false);
                }
            }}
            onTouchStart={pauseForTouch}
            onTouchEnd={resumeAfterTouch}
        >
            <div className="testimonialsViewport" ref={viewportRef} onScroll={handleScroll}>
                <div className="testimonialsTrack" style={{ transform: `translateX(-${index * 100}%)` }}>
                    {testimonials.map((testimonial) => (
                        <article className="testimonialCard" key={testimonial.id}>
                            <i className="ti ti-quote testimonialCard__quote" aria-hidden="true" />
                            <p>{testimonial.quote}</p>
                            <Author testimonial={testimonial} />
                        </article>
                    ))}
                </div>
            </div>

            {desktop && testimonials.length > 1 ? (
                <div className="testimonialsNav">
                    <button
                        type="button"
                        className="testimonialsArrow"
                        onClick={() => goTo(index - 1)}
                        aria-label={t('Témoignage précédent')}
                    >
                        <i className="ti ti-chevron-left" aria-hidden="true" />
                    </button>
                    <div className="testimonialsDots" role="tablist" aria-label={t('Choisir un témoignage')}>
                        {testimonials.map((testimonial, position) => (
                            <button
                                type="button"
                                key={testimonial.id}
                                className={position === index ? 'is-active' : ''}
                                onClick={() => goTo(position)}
                                aria-label={`Témoignage ${position + 1}`}
                                aria-current={position === index}
                            />
                        ))}
                    </div>
                    <button
                        type="button"
                        className="testimonialsArrow"
                        onClick={() => goTo(index + 1)}
                        aria-label={t('Témoignage suivant')}
                    >
                        <i className="ti ti-chevron-right" aria-hidden="true" />
                    </button>
                </div>
            ) : (
                <p className="testimonialsHint">
                    <i className="ti ti-refresh" aria-hidden="true" /> Défilement automatique — vous pouvez aussi faire
                    glisser.
                </p>
            )}
        </div>
    );
}
