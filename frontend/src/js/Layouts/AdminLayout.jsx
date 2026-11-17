import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import FlashMessages from '../Components/FlashMessages';

const navigation = [
    { href: '/admin', label: 'Tableau de bord', icon: 'ti-layout-dashboard', exact: true },
    { href: '/admin/quotes', label: 'Demandes de devis', icon: 'ti-file-invoice' },
    { href: '/admin/projects', label: 'Projets', icon: 'ti-folder' },
    { href: '/admin/services', label: 'Services & tarifs', icon: 'ti-list-details' },
    { href: '/admin/journey', label: 'Parcours & compétences', icon: 'ti-route' },
    { href: '/admin/testimonials', label: 'Témoignages', icon: 'ti-message-quote' },
    { href: '/admin/faqs', label: 'FAQ', icon: 'ti-help-circle' },
    { href: '/admin/settings', label: 'Réglages du site', icon: 'ti-settings' },
    { href: '/admin/compte', label: 'Mon compte', icon: 'ti-user-circle' },
];

export default function AdminLayout({ title, subtitle, actions, children }) {
    const { auth, flash, notifications, site } = usePage().props;
    const { url } = usePage();
    const [open, setOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    useEffect(() => {
        setOpen(false);
        setNotificationsOpen(false);
    }, [url]);

    useEffect(() => {
        if (!notificationsOpen) {
            return undefined;
        }

        function handlePointerDown(event) {
            if (!event.target.closest('.adminNotif')) {
                setNotificationsOpen(false);
            }
        }

        document.addEventListener('mousedown', handlePointerDown);

        return () => document.removeEventListener('mousedown', handlePointerDown);
    }, [notificationsOpen]);

    function logout(event) {
        event.preventDefault();
        router.post('/deconnexion');
    }

    const isActive = (item) =>
        item.exact ? url === item.href || url.startsWith(`${item.href}?`) : url.startsWith(item.href);

    return (
        <div className="adminShell">
            <div className="grainOverlay" aria-hidden="true" />

            <aside className={`adminSidebar ${open ? 'is-open' : ''}`}>
                <Link href="/admin" className="adminBrand">
                    <span className="brand__mark" aria-hidden="true">
                        <span>JSG</span>
                    </span>
                    <span>
                        <strong>JSG Crafters</strong>
                        <em>Administration</em>
                    </span>
                </Link>

                <nav className="adminNav" aria-label="Navigation administrateur">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`adminNav__link ${isActive(item) ? 'is-active' : ''}`}
                        >
                            <i className={`ti ${item.icon}`} aria-hidden="true" />
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="adminSidebar__footer">
                    <Link href="/" className="adminNav__link">
                        <i className="ti ti-world" aria-hidden="true" />
                        <span>Voir le site</span>
                    </Link>
                    <button type="button" className="adminNav__link" onClick={logout}>
                        <i className="ti ti-logout" aria-hidden="true" />
                        <span>Déconnexion</span>
                    </button>
                </div>
            </aside>

            {open ? (
                <button
                    type="button"
                    className="adminScrim"
                    aria-label="Fermer le menu"
                    onClick={() => setOpen(false)}
                />
            ) : null}

            <div className="adminMain">
                <header className="adminTopbar">
                    <button
                        type="button"
                        className="adminBurger"
                        aria-label="Ouvrir le menu"
                        onClick={() => setOpen((value) => !value)}
                    >
                        <i className="ti ti-menu-2" aria-hidden="true" />
                    </button>

                    <div className="adminTopbar__heading">
                        <span className="adminTopbar__eyebrow">Espace administrateur</span>
                        <h1>{title}</h1>
                        {subtitle ? <p>{subtitle}</p> : null}
                    </div>

                    <div className="adminTopbar__tools">
                        <div className="adminNotif">
                            <button
                                type="button"
                                className={`adminNotif__trigger ${notificationsOpen ? 'is-open' : ''}`}
                                aria-label={
                                    notifications?.count
                                        ? `Notifications : ${notifications.count} nouvelle(s) demande(s)`
                                        : 'Notifications'
                                }
                                aria-expanded={notificationsOpen}
                                onClick={() => setNotificationsOpen((value) => !value)}
                            >
                                <i className="ti ti-bell" aria-hidden="true" />
                                {notifications?.count ? (
                                    <span className="adminNotif__badge">
                                        {notifications.count > 9 ? '9+' : notifications.count}
                                    </span>
                                ) : null}
                            </button>

                            {notificationsOpen ? (
                                <div className="adminNotif__panel" role="dialog" aria-label="Notifications">
                                    <header className="adminNotif__panelHeader">
                                        <strong>Notifications</strong>
                                        <span>{notifications?.count || 0} nouvelle(s) demande(s)</span>
                                    </header>

                                    {notifications?.items?.length ? (
                                        <ul className="adminNotif__list">
                                            {notifications.items.map((item) => (
                                                <li key={item.id}>
                                                    <Link href={`/admin/quotes/${item.id}`}>
                                                        <span className="adminNotif__icon">
                                                            <i className="ti ti-file-invoice" aria-hidden="true" />
                                                        </span>
                                                        <span className="adminNotif__body">
                                                            <strong>{item.name}</strong>
                                                            <em>{item.service}</em>
                                                        </span>
                                                        <time dateTime={item.created_at}>
                                                            {new Date(item.created_at).toLocaleDateString('fr-FR', {
                                                                day: '2-digit',
                                                                month: 'short',
                                                            })}
                                                        </time>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="adminNotif__empty">
                                            <i className="ti ti-bell-off" aria-hidden="true" />
                                            Aucune nouvelle demande.
                                        </p>
                                    )}

                                    <Link href="/admin/quotes?status=new" className="adminNotif__footer">
                                        Voir toutes les demandes
                                        <i className="ti ti-arrow-right" aria-hidden="true" />
                                    </Link>
                                </div>
                            ) : null}
                        </div>

                        <div className="adminTopbar__user">
                            {site?.avatar_image ? (
                                <img
                                    className="adminAvatar adminAvatar--photo"
                                    src={site.avatar_image}
                                    alt=""
                                    width="40"
                                    height="40"
                                />
                            ) : (
                                <span className="adminAvatar" aria-hidden="true">
                                    {auth?.user?.name
                                        ?.split(' ')
                                        .filter(Boolean)
                                        .slice(0, 2)
                                        .map((part) => part[0])
                                        .join('') || 'JS'}
                                </span>
                            )}
                            <div>
                                <strong>{auth?.user?.name || 'Administrateur'}</strong>
                                <em>{auth?.user?.email}</em>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="adminContent">
                    {actions ? <div className="adminPageActions">{actions}</div> : null}
                    {children}
                </div>
            </div>

            <FlashMessages />
        </div>
    );
}
