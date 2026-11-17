import { Link as InertiaLink } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { localizedPath } from '../lib/i18n';

/** Link qui préfixe automatiquement les URL par /en en anglais. */
export default function LocalizedLink({ href, ...props }) {
    const { locale } = usePage().props;

    return <InertiaLink href={localizedPath(href, locale)} {...props} />;
}
