import { useEffect } from 'react';

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Remplit la ligne dorée des frises (.timeline) au fil du défilement.
 * La progression est exposée via la variable CSS --timeline-progress (0 → 1).
 */
export function useTimelineDraw() {
    useEffect(() => {
        const timelines = Array.from(document.querySelectorAll('.timeline'));

        if (timelines.length === 0) {
            return;
        }

        if (prefersReducedMotion()) {
            timelines.forEach((element) => element.style.setProperty('--timeline-progress', '1'));
            return;
        }

        let frame = 0;

        const update = () => {
            frame = 0;
            const viewport = window.innerHeight;

            timelines.forEach((element) => {
                const rect = element.getBoundingClientRect();
                const progress = (viewport * 0.72 - rect.top) / Math.max(rect.height, 1);
                element.style.setProperty('--timeline-progress', String(Math.min(1, Math.max(0, progress))));
            });
        };

        const onScroll = () => {
            if (!frame) {
                frame = requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);
}
