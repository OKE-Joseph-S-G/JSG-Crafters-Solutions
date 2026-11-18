import { forwardRef } from 'react';
import { Link as InertiaLink, usePage } from '@inertiajs/react';
import { localizedPath } from '../lib/i18n';

/** Link qui préfixe automatiquement les URL par /en en anglais. */
const LocalizedLink = forwardRef(function LocalizedLink({ href, ...props }, ref) {
    const { locale } = usePage().props;
    const localized = localizedPath(href, locale);

    // Les liens avec une ancre sont gérés par le navigateur : Inertia ne
    // descend pas toujours jusqu'à la section cible après la navigation.
    if (localized.includes('#')) {
        return <a ref={ref} href={localized} {...props} />;
    }

    return <InertiaLink ref={ref} href={localized} {...props} />;
});

export default LocalizedLink;
