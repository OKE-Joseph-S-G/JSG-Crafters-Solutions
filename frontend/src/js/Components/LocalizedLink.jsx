import { forwardRef } from 'react';
import { Link as InertiaLink, usePage } from '@inertiajs/react';
import { localizedPath } from '../lib/i18n';

/** Link qui préfixe automatiquement les URL par /en en anglais. */
const LocalizedLink = forwardRef(function LocalizedLink({ href, ...props }, ref) {
    const { locale } = usePage().props;

    return <InertiaLink ref={ref} href={localizedPath(href, locale)} {...props} />;
});

export default LocalizedLink;
