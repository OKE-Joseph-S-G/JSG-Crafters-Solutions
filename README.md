# JSG Crafters — Portfolio & estimation de devis

Portfolio professionnel de **Gbènakpon Sèkloka Joseph OKE**, créateur de **JSG Crafters Solutions**
(marque d'entreprise en cours de création). Le site présente le parcours, les services et les
réalisations, et permet aux visiteurs de demander un devis. Un espace d'administration protégé
permet de gérer tout le contenu et de répondre aux demandes.

Design sombre et doré (Playfair Display + Plus Jakarta Sans), animations discrètes, interface
entièrement responsive.

Dépôt source : https://github.com/OKE-Joseph-S-G/JSG-Crafters-Solutions

## Structure du projet

Le dépôt est séparé en deux applications :

```
frontend/   React 19 + Inertia + Vite (sources, styles, dépendances npm)
backend/    Laravel 13 (routes, contrôleurs, modèles, vues Blade, public/)
```

- `frontend/src/js` : pages, composants et layouts Inertia.
- `frontend/src/css/app.css` : design system complet.
- `backend/public` : document root du vhost Laragon/Apache.
- Le build Vite est généré dans `backend/public/build`.

## Stack technique

| Couche | Technologie |
| --- | --- |
| Backend | Laravel 13 (PHP 8.2+) |
| Frontend | Inertia.js 3 + React 19 + Vite |
| Styles | CSS personnalisé (aucun framework CSS) |
| Base de données | MySQL 8 |
| PDF | barryvdh/laravel-dompdf |
| E-mails | SMTP (ou driver `log` en local) |

## Fonctionnalités

- **Public** : accueil, CV vivant (`/cv` avec aperçu PDF), projets filtrables (web / mobile / desktop),
  études de cas détaillées, parcours (expériences, formations, compétences), section « Preuves »,
  retours de projets en carrousel, formulaire de devis, mentions légales, `sitemap.xml`, badge de
  disponibilité, réservation d'appel et bouton WhatsApp.
- **Administration** (`/admin`) : tableau de bord, demandes de devis (statut, réponse par e-mail,
  export PDF), projets (+ galeries d'images, publication/masquage en un clic), services & tarifs,
  parcours & compétences, témoignages, FAQ et réglages du site (dont CV, disponibilité et lien de
  réservation).
- **Animations** : révélation des éléments au scroll, monogramme JSG, texte « À propos » tapé
  caractère par caractère, portrait qui se retourne, compteurs, frises dessinées, carrousel de
  témoignages, transitions de page, barre de progression, halo des boutons. Tout est désactivé ou
  figé quand `prefers-reduced-motion` est actif.
- **Sécurité** : authentification admin, middleware dédié, CSRF, limitation de débit, honeypot et
  délai minimum sur le formulaire de devis, validation stricte, en-têtes de sécurité, CSP en
  production. Audit `k6` fourni dans `backend/tests/k6/`.

## Prérequis

- PHP 8.2+ avec les extensions usuelles de Laravel
- Composer
- Node.js 20+ et npm
- MySQL 8 (Laragon, WAMP, MAMP ou serveur dédié)

## Installation locale (Laragon)

1. **Créer la base de données**

   ```sql
   CREATE DATABASE jsg_crafters CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. **Installer les dépendances**

   ```bash
   cd backend && composer install
   cd ../frontend && npm install
   ```

3. **Configurer l'environnement**

   ```bash
   cd ../backend
   copy .env.example .env
   php artisan key:generate
   ```

   Renseigner ensuite la base et les accès dans `.env` :

   ```env
   APP_URL=http://jsg-crafters.test
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=jsg_crafters
   DB_USERNAME=root
   DB_PASSWORD=

   ADMIN_EMAIL=admin@jsgcrafters.test
   ADMIN_PASSWORD=changez-moi
   ADMIN_NAME="Gbènakpon Sèkloka Joseph OKE"

   MAIL_MAILER=log
   ```

   En local, `MAIL_MAILER=log` écrit les e-mails dans `storage/logs/laravel.log`. En production,
   configurez un vrai SMTP (voir plus bas).

4. **Initialiser la base**

   ```bash
   php artisan migrate --seed
   php artisan storage:link
   ```

5. **Compiler le frontend**

   ```bash
   cd ../frontend
   npm run build
   # ou, pour développer :
   npm run dev
   ```

6. **Ouvrir le site**

   - Laragon : `http://jsg-crafters.test` (document root : `backend/public`)
   - ou : `cd backend && php artisan serve` puis `http://127.0.0.1:8000`

   > Sur Windows, préférez le vhost Apache de Laragon : le serveur intégré de PHP est
   > mono-thread et peut bloquer plusieurs secondes sur des requêtes simultanées.

## Accès administrateur

L'administrateur est créé par `AdminUserSeeder` à partir des variables `ADMIN_*` du `.env`.

- URL : `/connexion`
- E-mail : valeur de `ADMIN_EMAIL`
- Mot de passe : valeur de `ADMIN_PASSWORD`

Le mot de passe ne doit jamais être écrit dans le code : `AdminUserSeeder` lit uniquement
`ADMIN_EMAIL` / `ADMIN_PASSWORD` depuis `.env` et ignore le seeder si ces variables sont absentes.
`.env` est ignoré par Git. Après la première connexion, changez le mot de passe depuis **Mon compte**.

## Contenu et images

Les contenus de démonstration sont fournis par les seeders :

- `ProjectSeeder` : 18 projets réels (Klèvi, ColLyc, ShopFlow, ABCB, Autoprocure, Campus Connect,
  SIGAM, Arconseil, Maderas & Leñas, HealthTrack, etc.).
- `ServiceSeeder`, `FaqSeeder`, `ProcessStepSeeder`, `JourneySeeder`, `SettingSeeder`.
- `TestimonialSeeder` : 4 retours construits à partir des champs « résultat » des projets réels
  (Klèvi, ColLyc, ShopFlow, ABCB) — aucune citation de client inventée. Remplaçable depuis l'admin.

Les couvertures SVG des projets sans captures sont générées depuis le dossier `backend` :

```bash
php scripts/generate-project-covers.php
```

Les images des projets se trouvent dans `backend/public/images/projects/`. Les images téléversées
depuis l'administration sont stockées dans `backend/storage/app/public` (lien public via
`php artisan storage:link`).

## E-mails

En production, configurez un SMTP dans `.env` :

```env
MAIL_MAILER=smtp
MAIL_SCHEME=null
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME="votre-compte@gmail.com"
MAIL_PASSWORD="mot-de-passe-application"
MAIL_FROM_ADDRESS="votre-compte@gmail.com"
MAIL_FROM_NAME="JSG Crafters"
MAIL_NOTIFICATION_TO="votre-compte@gmail.com"
```

- Port **587** : laissez `MAIL_SCHEME=null` (Symfony Mailer négocie STARTTLS tout seul).
- Port **465** : utilisez `MAIL_SCHEME=smtps`.
- Gmail exige un **mot de passe d'application** (compte Google → Sécurité → Validation en deux étapes
  → Mots de passe des applications), pas le mot de passe du compte.
- `MAIL_NOTIFICATION_TO` reçoit les demandes de devis ; il se règle aussi dans
  **Admin → Réglages du site**.

Test rapide d'envoi (depuis `backend`) :

```bash
php artisan tinker --execute="Mail::raw('Test SMTP', fn (\$m) => \$m->to('votre-compte@gmail.com')->subject('Test SMTP'));"
```

Les mots de passe d'application ne doivent **jamais** être commités. `.env` est ignoré par Git.

## Déploiement

**Netlify ne peut pas héberger une application Laravel** (backend PHP + base de données). Il faut un
hébergement PHP :

- VPS (Ubuntu + Nginx + PHP-FPM + MySQL), ou
- hébergement mutualisé compatible Laravel.

Points d'attention :

1. `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL=https://votre-domaine.com` (dans `backend/.env`).
2. `php artisan migrate --force`, `php artisan config:cache`, `route:cache`, `view:cache`.
3. `cd frontend && npm ci && npm run build` : le build est écrit dans `backend/public/build`.
4. Le document root doit pointer vers `backend/public/`.
5. Sauvegarder la base et le dossier `backend/storage/`.
6. Servir le site en HTTPS.

## Tests et vérifications

```bash
cd backend
php artisan test
php artisan route:list

cd ../frontend
npm run build
```

Audit de sécurité/charge de l'espace admin avec k6 (les identifiants sont lus depuis `backend/.env`) :

```bash
cd backend
$env:K6_ADMIN_EMAIL = (Get-Content .env | Where-Object { $_ -match '^ADMIN_EMAIL=' }) -split '=',2 | Select-Object -Last 1
$env:K6_ADMIN_PASSWORD = (Get-Content .env | Where-Object { $_ -match '^ADMIN_PASSWORD=' }) -split '=',2 | Select-Object -Last 1
k6 run tests/k6/admin-security.js
```

Le test vérifie les redirections des invités, l'accès en session, le rejet CSRF (419), les en-têtes
de sécurité et le verrouillage après plusieurs échecs de connexion (429). Il bloque temporairement
la connexion depuis l'IP utilisée pendant environ une minute.

## Structure utile

```
frontend/src/js/Pages/          Pages Inertia (publiques et admin)
frontend/src/js/Components/     Composants React réutilisables
frontend/src/js/Layouts/        Layouts public et admin
frontend/src/css/app.css        Design system complet
frontend/vite.config.js         Build dirigé vers backend/public/build

backend/app/Http/Controllers/   Contrôleurs publics et admin
backend/app/Models/             Modèles Eloquent
backend/app/Support/            Réglages du site (cache + base)
backend/database/seeders/       Contenus de démonstration
backend/tests/k6/               Script d'audit k6 de l'espace admin
backend/lang/fr/                Messages de validation en français
backend/routes/web.php          Toutes les routes
backend/public/                 Document root du vhost
backend/scripts/                Générateur de couvertures SVG
```

## Auteur

**Gbènakpon Sèkloka Joseph OKE** — créateur de JSG Crafters Solutions
[Cotonou, Bénin](mailto:gbesekjosoke2006@gmail.com)

---

_De l'idée au code, avec une rigueur architecturale._
