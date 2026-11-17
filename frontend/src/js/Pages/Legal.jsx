import { usePage } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';
import { useT } from '../lib/i18n';

export default function Legal() {
    const { site } = usePage().props;
    const t = useT();

    return (
        <PublicLayout
            title={t('Mentions légales')}
            description={t('Mentions légales, statut du projet JSG Crafters et politique de confidentialité du portfolio.')}
        >
            <section className="pageHero">
                <div className="container">
                    <div className="hero__eyebrow">{t('Informations légales')}</div>
                    <h1>
                        {t('Mentions légales')}
                        <em>{t(' & confidentialité.')}</em>
                    </h1>
                    <p className="lead">
                        {t('Ce portfolio est un site personnel professionnel. Il présente le travail et le parcours de son auteur, ainsi que la marque d’entreprise JSG Crafters.')}
                    </p>
                </div>
            </section>

            <section className="section section--alt">
                <div className="container legal">
                    <div className="legalNotice">
                        <i className="ti ti-info-circle" aria-hidden="true" />
                        <p>{t(site.company_status)}</p>
                    </div>

                    <h2>{t('Éditeur du site')}</h2>
                    <p>
                        <strong>{site.creator_name}</strong>, {t('développeur Full Stack, agissant à titre personnel.')}
                        <br />
                        {site.creator_title}.
                        <br />
                        {t('Adresse :')} {site.location}.
                        <br />
                        {t('E-mail :')} <a href={`mailto:${site.email}`}>{site.email}</a>.
                        <br />
                        {t('Téléphone :')} <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>.
                    </p>

                    <h2>{t('Statut de JSG Crafters Solutions')}</h2>
                    <p>
                        {t('JSG Crafters Solutions est une marque d’entreprise en cours de création. Aucune société n’est actuellement immatriculée sous ce nom. Les mentions, tarifs et services présentés sur ce site ont une valeur informative et ne constituent pas une offre commerciale engageante.')}
                    </p>

                    <h2>{t('Hébergement')}</h2>
                    <p>
                        {t('Ce site est hébergé par alwaysdata (https://www.alwaysdata.com) sur le domaine josephsgoke.alwaysdata.net. L’hébergeur fournit l’infrastructure PHP et MySQL necessaire au fonctionnement du portfolio.')}
                    </p>

                    <h2>{t('Propriété intellectuelle')}</h2>
                    <p>
                        {t('L’ensemble des contenus (textes, images, captures de projets, code, identité visuelle) est la propriété de')} {site.creator_name}{t(', sauf mention contraire. Toute reproduction, même partielle, sans autorisation écrite est interdite. Les marques et logos tiers cités appartiennent à leurs propriétaires respectifs.')}
                    </p>

                    <h2>{t('Données personnelles')}</h2>
                    <p>
                        {t('Les informations transmises via le formulaire de devis (nom, téléphone, e-mail, description du projet) sont utilisées uniquement pour répondre à votre demande. Elles ne sont ni revendues ni transmises à des tiers. Elles sont conservées le temps nécessaire au suivi de la relation, puis supprimées sur demande.')}
                    </p>
                    <p>
                        {t('Conformément à la réglementation applicable, vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à')}{' '}
                        <a href={`mailto:${site.email}`}>{site.email}</a>.
                    </p>

                    <h2>{t('Cookies')}</h2>
                    <p>
                        {t('Ce site n’utilise pas de cookies publicitaires ni de traceurs tiers. Seuls des cookies techniques de session sont utilisés pour l’authentification à l’espace d’administration.')}
                    </p>

                    <h2>{t('Sécurité')}</h2>
                    <p>
                        {t('Les formulaires sont protégés contre les envois automatisés et les requêtes frauduleuses. Les communications sont chiffrées via HTTPS. Aucun mot de passe ou secret technique n’est exposé dans le code public.')}
                    </p>

                    <h2>{t('Contact')}</h2>
                    <p>
                        {t('Pour toute question relative à ce site ou à ces mentions :')}{' '}
                        <a href={`mailto:${site.email}`}>{site.email}</a> — {site.phone}.
                    </p>

                    <p className="legal__updated">{t('Dernière mise à jour : novembre 2026.')}</p>
                </div>
            </section>
        </PublicLayout>
    );
}
