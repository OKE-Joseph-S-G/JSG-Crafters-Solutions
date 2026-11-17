# Déploiement sur alwaysdata

## 1. À préparer dans l'interface alwaysdata

1. **Environment → PHP** : choisir **PHP 8.2 ou supérieur** (Laravel 13 le demande).
2. **Databases** : créer une base MySQL et noter le nom de la base, l'utilisateur, le mot de passe
   et l'hôte MySQL affiché (souvent `mysql-<login>.alwaysdata.net`).
3. **Remote access** : vérifier que l'accès **SSH** est activé (le FTP fonctionne aussi, mais SSH
   permet d'exécuter `composer` et `artisan` directement sur le serveur).
4. **Sites** : la racine du site `josephsgoke.alwaysdata.net` doit pointer vers le dossier
   **`backend/public`**. Si alwaysdata ne permet pas de choisir ce dossier, il faudra déposer le
   contenu de `backend/public` à la racine du site et ajuster les chemins.

## 2. à me fournir sans coller les secrets dans la conversation

Copier `deploy/credentials.example` vers `deploy/credentials`, puis remplir les valeurs.
Ce dossier est ignoré par Git : les secrets ne seront jamais commités ni poussés sur GitHub.

Dis-moi ensuite simplement :
- que `deploy/credentials` est prêt ;
- si l'accès est **SSH ou FTP** ;
- si tu veux utiliser `josephsgoke.alwaysdata.net` ou un domaine personnalisé ;
- si tu veux activer l'envoi d'e-mails SMTP.

## 3. Ce que je ferai

Avec l'accès SSH :
1. upload du code (hors `.env`, `vendor`, `node_modules`, fichiers non suivis) ;
2. dépôt de `backend/.env.production` avec `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL`,
   base de données, `ADMIN_*` et SMTP ;
3. `composer install --no-dev --optimize-autoloader` ;
4. `php artisan migrate --force`, `config:cache`, `route:cache`, `view:cache` ;
5. `php artisan storage:link` ;
6. `npm ci && npm run build` si Node est disponible sur le serveur, sinon build local puis upload de
   `backend/public/build` ;
7. vérification HTTP : page d'accueil, `/cv`, `/projets`, `/admin` (redirection), sitemap et en-têtes
   de sécurité.

Avec l'accès FTP uniquement, j'uploaderai aussi `backend/vendor` et `backend/public/build` depuis la
machine locale, puis il faudra exécuter les commandes `artisan` via le shell alwaysdata (ou me
demander de préparer un script à lancer depuis l'interface).

## 4. Après le déploiement

- Changer le mot de passe admin si `ADMIN_PASSWORD` a été utilisé pour le seeder.
- Vérifier que `APP_DEBUG=false` et `APP_ENV=production` sont bien en place (CSP actif).
- Tester le formulaire de devis et la réception des e-mails.
- Faire une sauvegarde de la base et de `backend/storage`.
