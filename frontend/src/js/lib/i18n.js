import { useMemo } from 'react';
import { usePage } from '@inertiajs/react';
import contentEn from './content-en.json';

/**
 * Traductions « chaîne française → chaîne anglaise ».
 * Le français reste la langue source : t('texte') renvoie donc le texte tel quel
 * en français, et sa traduction en anglais.
 */
const en = {
    // Navigation
    Accueil: 'Home',
    Projets: 'Projects',
    Parcours: 'Journey',
    CV: 'CV',
    Services: 'Services',
    Contact: 'Contact',
    Administration: 'Admin',
    'Demander un devis': 'Request a quote',
    'Réserver un appel': 'Book a call',
    'Voir le site': 'View site',
    Déconnexion: 'Log out',
    'Ouvrir le menu': 'Open menu',
    'Fermer le menu': 'Close menu',
    'Nouveau projet': 'New project',
    'Passer au thème clair': 'Switch to light theme',
    'Passer au thème sombre': 'Switch to dark theme',

    // Hero
    'Développeur Full Stack · Solutions digitales': 'Full Stack Developer · Digital solutions',
    'Une architecture numérique pensée pour durer.': 'A digital architecture built to last.',
    'Une architecture numérique': 'A digital architecture',
    ' pensée pour durer.': ' built to last.',
    'Je conçois des sites, applications et systèmes sur mesure, avec la rigueur d’un bureau d’études et l’exigence d’un studio de design — pour des entreprises qui veulent être prises au sérieux en ligne.': 'I design websites, applications and custom systems, combining engineering rigor with design studio standards — for businesses that want to be taken seriously online.',
    'Démarrer un projet': 'Start a project',
    'Réserver un appel de 15 min': 'Book a 15-minute call',
    'Voir les réalisations': 'View projects',
    'Réserver': 'Book',
    'Projets documentés': 'Documented projects',
    'Années de pratique': 'Years of experience',
    'Tarifs indicatifs': 'Indicative pricing',
    'Site vitrine': 'Showcase website',
    'Site d’entreprise': 'Business website',
    'Application sur mesure': 'Custom application',
    'Devis gratuit et sans engagement': 'Free quote, no obligation',
    'Dès 150 000 F': 'From 150,000 FCFA',
    'Dès 350 000 F': 'From 350,000 FCFA',
    'Dès 800 000 F': 'From 800,000 FCFA',

    // Sections
    'Preuves': 'Proof',
    'Des projets vérifiables, pas des promesses.': 'Verifiable projects, not promises.',
    'Chaque étude de cas expose le problème, la solution et le résultat. Les démonstrations et le code source sont liés lorsqu’ils sont publics — sans résultat inventé.': 'Every case study shows the problem, the solution and the result. Demos and source code are linked when public — with no invented metrics.',
    'projets documentés': 'documented projects',
    'avec démo ou code source public': 'with public demo or source code',
    'des études de cas complètes': 'of complete case studies',
    'offres cadrées et chiffrées': 'clear, priced offers',
    'Sécurité et sauvegardes': 'Security and backups',
    'Versionnage et documentation': 'Version control and documentation',
    'Réponse sous 24 h ouvrées': 'Reply within 24 business hours',

    'À propos': 'About',
    'Un partenaire digital, pas seulement un prestataire': 'A digital partner, not just a vendor',
    'Services & tarifs': 'Services & pricing',
    'Des offres claires, du site vitrine au système sur mesure.': 'Clear offers, from showcase sites to custom systems.',
    'Chaque projet est chiffré selon son périmètre réel. Les fourchettes ci-dessous donnent un repère ; le devis final est établi après un échange.': 'Each project is priced according to its real scope. The ranges below are a guide; the final quote is prepared after a discussion.',

    'Réalisations': 'Projects',
    'Des projets concrets, documentés avec honnêteté.': 'Real projects, documented honestly.',
    'Chaque étude de cas présente le problème, la solution mise en place et le résultat observé. Les technologies indiquées sont celles réellement utilisées.': 'Each case study presents the problem, the solution implemented and the observed result. The technologies listed are the ones actually used.',
    'Tous les projets': 'All projects',
    'Web': 'Web',
    'Mobile': 'Mobile',
    'Desktop': 'Desktop',
    'Aucun projet dans cette catégorie pour le moment.': 'No projects in this category yet.',
    'Un projet en tête ?': 'Have a project in mind?',
    'Construisons quelque chose de solide.': 'Let’s build something solid.',
    'Un appel de 15 minutes suffit souvent à cadrer le besoin. Vous repartez avec une première lecture technique et un ordre de grandeur budgétaire.': 'A 15-minute call is often enough to scope the need. You leave with a first technical read and a budget range.',
    'Étude de cas': 'Case study',
    'Résultat': 'Result',
    'Sélection': 'Featured',
    'Problème': 'Problem',
    'Solution': 'Solution',
    'Voir le projet': 'View project',
    'technologies': 'technologies',
    'année de livraison': 'delivery year',
    'démonstration': 'demo',
    'code source': 'source code',
    'En ligne': 'Online',
    'Sur demande': 'On request',
    'Public': 'Public',
    'Privé': 'Private',
    'Autres projets': 'Other projects',
    'Passons de l’idée à un résultat mesurable.': 'Let’s turn the idea into a measurable result.',

    'Parcours': 'Journey',
    'Développeur Full Stack, orienté qualité et clarté.': 'Full Stack Developer, focused on quality and clarity.',
    'Expériences': 'Experience',
    'Formation': 'Education',
    'Compétences': 'Skills',
    'Langues': 'Languages',
    'Ce que j’ai construit.': 'What I’ve built.',
    'Ce que j’ai appris.': 'What I’ve learned.',
    'Des outils maîtrisés, choisis avec raison.': 'Tools I master, chosen for a reason.',
    'Télécharger mon CV': 'Download my CV',

    // CV page
    'Curriculum vitae': 'Curriculum vitae',
    'Un CV vivant,': 'A living CV,',
    ' pas une pièce jointe oubliée.': ' not a forgotten attachment.',
    'Développeur Full Stack — web, mobile et DevOps. Cette page résume l’essentiel ; le PDF reste la version imprimable, mise à jour depuis l’administration.': 'Full Stack Developer — web, mobile and DevOps. This page summarises the essentials; the PDF remains the printable version, updated from the admin area.',
    'Disponible pour de nouveaux projets — réponse sous 24 h': 'Available for new projects — reply within 24 hours',
    'Ouvert aux missions': 'Open to assignments',
    'Télécharger le PDF': 'Download the PDF',
    'Ouvrir dans un onglet': 'Open in a new tab',
    'Demander le CV': 'Request the CV',
    'Aperçu PDF': 'PDF preview',
    'CV — aperçu PDF': 'CV — PDF preview',
    'Ouvrir le PDF': 'Open the PDF',
    'Aperçu de la première page du CV de Gbènakpon Sèkloka Joseph OKE': 'Preview of the first page of Gbènakpon Sèkloka Joseph OKE’s CV',
    'Le CV n’est pas encore disponible en ligne.': 'The CV is not available online yet.',
    'Demander une copie': 'Request a copy',
    'Points clés': 'Highlights',
    'Ce que j’apporte à une équipe ou à un projet.': 'What I bring to a team or project.',
    'Full Stack': 'Full Stack',
    'Sécurité': 'Security',
    'Résultats': 'Results',
    'Laravel, React, Vue 3, React Native, API REST et bases SQL. Du schéma de données à l’interface finale.': 'Laravel, React, Vue 3, React Native, REST APIs and SQL databases. From the data schema to the final interface.',
    'Docker, CI/CD GitHub Actions, Linux, Nginx, supervision et sauvegardes restaurées, pas seulement planifiées.': 'Docker, CI/CD with GitHub Actions, Linux, Nginx, monitoring and restored backups — not just scheduled ones.',
    'OWASP Top 10, jetons CSRF, limitation de tentatives, validation stricte et audits applicatifs.': 'OWASP Top 10, CSRF tokens, rate limiting, strict validation and application audits.',
    'Un parcours nourri par la pratique.': 'A career shaped by practice.',
    'Apprendre en continu, livrer avec rigueur.': 'Keep learning, deliver with rigor.',
    'Des niveaux nuancés : « expert » signifie une pratique quotidienne, « amateur » un usage ponctuel et honnête.': 'Nuanced levels: “expert” means daily practice, “amateur” means honest occasional use.',
    'Des projets concrets, documentés.': 'Real, documented projects.',
    'Tous les projets': 'All projects',
    'Vous cherchez un profil Full Stack fiable ?': 'Looking for a reliable Full Stack profile?',
    'Disponible pour une mission, un renfort d’équipe ou un projet complet. Un appel de 15 minutes suffit pour vérifier l’adéquation.': 'Available for an assignment, team support or a full project. A 15-minute call is enough to check the fit.',

    // Contact / CTA
    'Contact': 'Contact',
    'Parlons de votre projet.': 'Let’s talk about your project.',
    'Un échange clair, un devis détaillé et une réponse sous 24 h ouvrées. Choisissez le canal qui vous convient.': 'A clear discussion, a detailed quote and a reply within 24 business hours. Choose the channel that suits you.',
    'Écrire un e-mail': 'Send an email',
    'Décrivez votre besoin en quelques lignes. Je vous réponds sous 24 h ouvrées avec une première lecture et, si possible, une estimation.': 'Describe your need in a few lines. I will reply within 24 business hours with a first read and, if possible, an estimate.',
    'Démarrer un projet': 'Start a project',
    'Nom complet *': 'Full name *',
    'Téléphone / WhatsApp *': 'Phone / WhatsApp *',
    'E-mail *': 'Email *',
    'Service souhaité *': 'Service needed *',
    'Budget envisagé': 'Budget',
    'Autre montant (je précise)': 'Other amount (I specify)',
    'Votre budget en FCFA': 'Your budget in FCFA',
    'Montant en FCFA, chiffres seulement.': 'Amount in FCFA, digits only.',
    'Pays / indicatif *': 'Country / dial code *',
    'L’indicatif est ajouté automatiquement au numéro.': 'The dial code is added automatically to the number.',
    'Votre projet *': 'Your project *',
    'Décrivez votre activité, votre besoin, vos délais…': 'Describe your business, your need, your timeline…',
    'J’accepte que mes informations soient utilisées uniquement pour être recontacté au sujet de cette demande.': 'I agree that my information will only be used to follow up on this request.',
    'Envoyer ma demande': 'Send my request',
    'Envoi…': 'Sending…',
    'Réponse sous 24 à 48 h. Aucune donnée n’est revendue ni partagée.': 'Reply within 24 to 48 hours. No data is sold or shared.',
    'Demande envoyée.': 'Request sent.',
    'Votre demande est bien enregistrée. Je vous réponds sous 24 h ouvrées avec une première lecture de votre besoin.': 'Your request has been saved. I will reply within 24 business hours with a first read of your need.',
    'Envoyer une autre demande': 'Send another request',
    'Réponse sous 24 h': 'Reply within 24 hours',

    // Témoignages / FAQ
    'Retours de projets': 'Project feedback',
    'Ce que disent les projets.': 'What the projects say.',
    'Résultats livrés sur des réalisations concrètes — modifiables à tout moment depuis l’administration.': 'Results delivered on real projects — editable anytime from the admin area.',
    'Défilement automatique — vous pouvez aussi faire glisser.': 'Auto-scrolling — you can also swipe.',
    'FAQ': 'FAQ',
    'Questions fréquentes': 'Frequently asked questions',

    // Mentions légales
    'Mentions légales': 'Legal notice',
    ' & confidentialité.': ' & privacy.',
    'Informations légales': 'Legal information',
    'Ce portfolio est un site personnel professionnel. Il présente le travail et le parcours de son auteur, ainsi que la marque JSG Crafters.': 'This portfolio is a professional personal website. It presents the work and journey of its author, as well as the JSG Crafters brand.',
    'Éditeur du site': 'Website publisher',
    'Agissant à titre personnel.': 'Acting in a personal capacity.',
    'Adresse :': 'Address:',
    'E-mail :': 'Email:',
    'Téléphone :': 'Phone:',
    'Statut de JSG Crafters Solutions': 'Status of JSG Crafters Solutions',
    'Hébergement': 'Hosting',
    'Propriété intellectuelle': 'Intellectual property',
    'Données personnelles': 'Personal data',
    'Cookies': 'Cookies',
    'Sécurité': 'Security',
    'Pour toute question relative à ce site ou à ces mentions :': 'For any question about this site or these notices:',
    'Dernière mise à jour : novembre 2026.': 'Last updated: November 2026.',
    'Retour au site': 'Back to site',
    'Retour au portfolio': 'Back to portfolio',
    'Connexion administrateur': 'Admin login',
    'ADRESSE E-MAIL': 'EMAIL ADDRESS',
    'MOT DE PASSE': 'PASSWORD',
    'Rester connecté sur cet appareil': 'Remember me on this device',
    'Se connecter': 'Log in',
    'Mot de passe oublié ?': 'Forgot password?',
    'Ces identifiants ne correspondent à aucun compte.': 'These credentials do not match any account.',
    'ESPACE D’ADMINISTRATION': 'ADMIN AREA',
    'Cet espace est réservé à l’administrateur du portfolio. Les tentatives sont limitées pour protéger le compte.': 'This area is reserved for the portfolio administrator. Attempts are rate-limited to protect the account.',

    // Pied de page
    'Navigation': 'Navigation',
    'CV en ligne': 'Online CV',
    'Expertises': 'Expertise',
    'Développement web': 'Web development',
    'Applications mobiles': 'Mobile apps',
    'Systèmes de gestion': 'Management systems',
    'Intelligence artificielle': 'Artificial intelligence',
    'Hébergement & maintenance': 'Hosting & maintenance',
    'Consulter mon CV': 'View my CV',
    'Créé par': 'Created by',

    // Titres de section (accueil)
    'Des projets qui parlent d’eux-mêmes.': 'Projects that speak for themselves.',
    'Applications de gestion, plateformes web et applications mobiles, documentées avec leurs objectifs et leurs résultats.': 'Management systems, web platforms and mobile apps, documented with their goals and results.',
    'Méthode': 'Method',
    'Un processus simple, sans zone d’ombre.': 'A simple process, with no grey area.',
    'Quatre étapes pour transformer une idée en produit numérique fiable.': 'Four steps to turn an idea into a reliable digital product.',
    'Expérience': 'Experience',
    'Un parcours nourri par la pratique.': 'A career shaped by practice.',
    'Voir le parcours complet': 'View the full journey',

    // Budget
    'Budget non défini': 'Budget not specified',
    'Moins de 150 000 FCFA': 'Under 150,000 FCFA',
    '150 000 – 300 000 FCFA': '150,000 – 300,000 FCFA',
    '300 000 – 600 000 FCFA': '300,000 – 600,000 FCFA',
    '600 000 – 1 000 000 FCFA': '600,000 – 1,000,000 FCFA',
    '1 000 000 – 2 000 000 FCFA': '1,000,000 – 2,000,000 FCFA',
    'Plus de 2 000 000 FCFA': 'Over 2,000,000 FCFA',

    // Mentions légales (texte complet)
    'Mentions légales, statut du projet JSG Crafters et politique de confidentialité du portfolio.': 'Legal notice, status of the JSG Crafters project and privacy policy of the portfolio.',
    'Informations légales': 'Legal information',
    ' & confidentialité.': ' & privacy.',
    'Ce portfolio est un site personnel professionnel. Il présente le travail et le parcours de son auteur, ainsi que la marque d’entreprise JSG Crafters.': 'This portfolio is a professional personal website. It presents the work and journey of its author, as well as the JSG Crafters brand.',
    'développeur Full Stack, agissant à titre personnel.': 'Full Stack Developer, acting in a personal capacity.',
    'Adresse :': 'Address:',
    'Statut de JSG Crafters Solutions': 'Status of JSG Crafters Solutions',
    'JSG Crafters Solutions est une marque d’entreprise en cours de création. Aucune société n’est actuellement immatriculée sous ce nom. Les mentions, tarifs et services présentés sur ce site ont une valeur informative et ne constituent pas une offre commerciale engageante.': 'JSG Crafters Solutions is a business brand being created. No company is currently registered under this name. The information, prices and services on this site are provided for information only and do not constitute a binding commercial offer.',
    'Hébergement': 'Hosting',
    'Ce site est hébergé par alwaysdata (https://www.alwaysdata.com) sur le domaine josephsgoke.alwaysdata.net. L’hébergeur fournit l’infrastructure PHP et MySQL necessaire au fonctionnement du portfolio.': 'This site is hosted by alwaysdata (https://www.alwaysdata.com) on the domain josephsgoke.alwaysdata.net. The host provides the PHP and MySQL infrastructure needed to run the portfolio.',
    'Propriété intellectuelle': 'Intellectual property',
    'L’ensemble des contenus (textes, images, captures de projets, code, identité visuelle) est la propriété de': 'All content (texts, images, project screenshots, code, visual identity) is the property of',
    ', sauf mention contraire. Toute reproduction, même partielle, sans autorisation écrite est interdite. Les marques et logos tiers cités appartiennent à leurs propriétaires respectifs.': ', unless otherwise stated. Any reproduction, even partial, without written permission is prohibited. Third-party brands and logos mentioned belong to their respective owners.',
    'Données personnelles': 'Personal data',
    'Les informations transmises via le formulaire de devis (nom, téléphone, e-mail, description du projet) sont utilisées uniquement pour répondre à votre demande. Elles ne sont ni revendues ni transmises à des tiers. Elles sont conservées le temps nécessaire au suivi de la relation, puis supprimées sur demande.': 'Information submitted through the quote form (name, phone, email, project description) is used only to reply to your request. It is neither sold nor shared with third parties. It is kept as long as needed to follow up, then deleted on request.',
    'Conformément à la réglementation applicable, vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à': 'In accordance with applicable regulations, you may request access, rectification or deletion of your data by writing to',
    'Cookies': 'Cookies',
    'Ce site n’utilise pas de cookies publicitaires ni de traceurs tiers. Seuls des cookies techniques de session sont utilisés pour l’authentification à l’espace d’administration.': 'This site does not use advertising cookies or third-party trackers. Only technical session cookies are used to authenticate the admin area.',
    'Sécurité': 'Security',
    'Les formulaires sont protégés contre les envois automatisés et les requêtes frauduleuses. Les communications sont chiffrées via HTTPS. Aucun mot de passe ou secret technique n’est exposé dans le code public.': 'Forms are protected against automated submissions and fraudulent requests. Communications are encrypted over HTTPS. No password or technical secret is exposed in the public code.',
    'Pour toute question relative à ce site ou à ces mentions :': 'For any question about this site or these notices:',
    'Dernière mise à jour : novembre 2026.': 'Last updated: November 2026.',

    // Pages projets / parcours / CV (compléments)
    'Études de cas : plateformes web, systèmes de gestion, applications mobiles et outils desktop réalisés par Gbènakpon Sèkloka Joseph OKE.': 'Case studies: web platforms, management systems, mobile apps and desktop tools built by Gbènakpon Sèkloka Joseph OKE.',
    'Des projets concrets,': 'Real projects,',
    ' documentés avec honnêteté.': ' documented honestly.',
    'Chaque étude de cas présente le problème, la solution mise en place et le résultat observé. Les technologies indiquées sont celles réellement utilisées.': 'Each case study presents the problem, the solution implemented and the observed result. The technologies listed are the ones actually used.',
    'Parcours professionnel, formation et compétences de Gbènakpon Sèkloka Joseph OKE, développeur Full Stack.': 'Career, education and skills of Gbènakpon Sèkloka Joseph OKE, Full Stack Developer.',
    'Développeur Full Stack,': 'Full Stack Developer,',
    ' orienté qualité et clarté.': ' focused on quality and clarity.',
    'Plus de trois ans de pratique entre développement web, applications mobiles, DevOps et audits de sécurité. Une formation continue, des projets concrets et une même exigence : livrer vite, proprement, et sans mauvaise surprise en production.': 'Over three years of practice across web development, mobile apps, DevOps and security audits. Continuous learning, real projects and the same standard: deliver fast, cleanly, and with no surprises in production.',
    'Ce que j’ai construit.': 'What I’ve built.',
    'Ce que j’ai appris.': 'What I’ve learned.',
    'Une boîte à outils choisie avec raison.': 'A toolbox chosen with care.',
    'Développeur Full Stack — web, mobile et DevOps. Cette page résume l’essentiel ; le PDF reste la version imprimable, mise à jour depuis l’administration.': 'Full Stack Developer — web, mobile and DevOps. This page summarises the essentials; the PDF remains the printable version, updated from the admin area.',
    'Ouvert aux missions': 'Open to assignments',
    'Points clés': 'Highlights',
    'Apprendre en continu, livrer avec rigueur.': 'Keep learning, deliver with rigor.',
    'Vous cherchez un profil Full Stack fiable ?': 'Looking for a reliable Full Stack profile?',
    'Disponible pour une mission, un renfort d’équipe ou un projet complet. Un appel de 15 minutes suffit pour vérifier l’adéquation.': 'Available for an assignment, team support or a full project. A 15-minute call is enough to check the fit.',

    // Libellés de catégories
    'Projet web': 'Web project',
    'Application mobile': 'Mobile app',
    'Application desktop': 'Desktop app',
    'Projet design': 'Design project',
    'Projet': 'Project',
    'Voir le projet': 'View project',
    'Étude de cas': 'Case study',
    // Libellés restants (interface publique)
    'Démo en ligne': 'Live demo',
    'Témoignage précédent': 'Previous testimonial',
    'Témoignage suivant': 'Next testimonial',
    'Choisir un témoignage': 'Choose a testimonial',
    'Téléphone': 'Phone',
    'Français': 'French',
    'années de pratique': 'years of experience',
    'langues parlées': 'languages spoken',
    'pôles : web, mobile, DevOps & sécurité': 'areas: web, mobile, DevOps & security',
    'Besoin d’un développeur qui comprend le métier ?': 'Need a developer who understands your business?',
    'Voir la démo': 'View demo',
    'Le projet en détail': 'Project details',
    'Image précédente': 'Previous image',
    'Image suivante': 'Next image',
    'Réalisations': 'Projects',
    'Des projets concrets, documentés.': 'Real, documented projects.',
    'Bénin': 'Benin',
    'Côte d’Ivoire': 'Côte d’Ivoire',
    'Sénégal': 'Senegal',
    'Guinée': 'Guinea',
    'États-Unis': 'United States',
    'Algérie': 'Algeria',
    'Égypte': 'Egypt',
    'Togo': 'Togo',
    'Ghana': 'Ghana',
    'Nigeria': 'Nigeria',
    'Burkina Faso': 'Burkina Faso',
    'Mali': 'Mali',
    'Cameroun': 'Cameroon',
    'Gabon': 'Gabon',
    'Congo': 'Congo',
    'RD Congo': 'DR Congo',
    'France': 'France',
    'Belgique': 'Belgium',
    'Suisse': 'Switzerland',
    'Espagne': 'Spain',
    'Allemagne': 'Germany',
    'Italie': 'Italy',
    'Royaume-Uni': 'United Kingdom',
    'Canada': 'Canada',
    'Maroc': 'Morocco',
    'Tunisie': 'Tunisia',
    'Afrique du Sud': 'South Africa',
    'From idea to code.': 'From idea to code.',
    'Courant': 'Fluent',
    'Collaboration': 'Collaboration',
    'Yoruba': 'Yoruba',
    'Goun': 'Goun',
    'Amateur': 'Basic',
    'Intermédiaire': 'Intermediate',
    'Avancé': 'Advanced',
    'Expert': 'Expert',
};


export function translator(locale) {
    if (locale === 'en') {
        return (text) => en[text] || contentEn[text] || text;
    }

    return (text) => text;
}

export function useT() {
    const { locale } = usePage().props;

    return useMemo(() => translator(locale), [locale]);
}

export function localizedPath(path, locale) {
    if (! path.startsWith('/')) {
        return path;
    }

    const isEn = path === '/en' || path.startsWith('/en/');

    if (locale === 'en' && ! isEn) {
        return `/en${path === '/' ? '' : path}`;
    }

    if (locale === 'fr' && isEn) {
        const stripped = path.slice(3);

        return stripped === '' ? '/' : stripped;
    }

    return path;
}
