import { useEffect } from 'react';

function prefersReducedMotion() {
    return (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

/** Met à jour --scroll-progress sur la racine (0 → 1) au fil du défilement. */
export function useScrollProgress() {
    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            document.documentElement.style.setProperty('--scroll-progress', String(progress));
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

/** Expose la position du pointeur aux boutons pour leur halo doré. */
export function useButtonHalo() {
    useEffect(() => {
        if (prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) {
            return;
        }

        const onMove = (event) => {
            const target = event.target instanceof Element ? event.target : null;
            const button = target?.closest('.btn:not(.btn--link), .iconBtn');

            if (!button) {
                return;
            }

            const rect = button.getBoundingClientRect();
            button.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
            button.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
        };

        document.addEventListener('pointermove', onMove, { passive: true });

        return () => document.removeEventListener('pointermove', onMove);
    }, []);
}
