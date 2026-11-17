import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

createInertiaApp({
    // Le titre SEO contient déjà la marque : on évite de l'ajouter deux fois.
    title: (title) => {
        const brand = 'JSG Crafters';
        if (!title) {
            return brand;
        }

        return title.includes(brand) ? title : `${title} — ${brand}`;
    },
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: '#c29b62',
    },
});
