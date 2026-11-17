<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'name' => 'Site vitrine',
                'icon' => 'ti ti-code',
                'summary' => 'Une présence en ligne claire, rapide et crédible pour présenter votre activité.',
                'price_from' => 150000,
                'price_to' => 300000,
                'features' => [
                    'Design professionnel et responsive',
                    '1 à 5 pages essentielles',
                    'Formulaire de contact',
                    'Certificat SSL et référencement de base',
                ],
            ],
            [
                'name' => "Site d'entreprise",
                'icon' => 'ti ti-building-skyscraper',
                'summary' => 'Un site complet avec espace d’administration pour gérer votre contenu en autonomie.',
                'price_from' => 350000,
                'price_to' => 600000,
                'features' => [
                    'Espace d’administration',
                    'Gestion du contenu et galerie photos',
                    'Carte Google Maps',
                    'Nom de domaine et hébergement (1 an)',
                ],
            ],
            [
                'name' => 'Site e-commerce',
                'icon' => 'ti ti-shopping-cart',
                'summary' => 'Une boutique en ligne pensée pour vendre, avec un tableau de bord simple à utiliser.',
                'price_from' => 600000,
                'price_to' => 1500000,
                'features' => [
                    'Catalogue et gestion des produits',
                    'Gestion des commandes',
                    'Paiement en ligne (Mobile Money, carte)',
                    'Formation du client à l’outil',
                ],
            ],
            [
                'name' => 'Application web sur mesure',
                'icon' => 'ti ti-app-window',
                'summary' => 'Logiciels de gestion, ERP/CRM, plateformes métier adaptées à vos processus.',
                'price_from' => 800000,
                'price_to' => 3000000,
                'features' => [
                    'Gestion de laboratoire, école, hôpital, pharmacie',
                    'ERP / CRM et tableaux de bord',
                    'Rôles, permissions et traçabilité',
                    'API et intégrations tierces',
                ],
            ],
            [
                'name' => 'Application Android',
                'icon' => 'ti ti-brand-android',
                'summary' => 'Une application mobile native moderne, connectée à vos données.',
                'price_from' => 600000,
                'price_to' => 2500000,
                'features' => [
                    'Interface moderne et fluide',
                    'Connexion à une base de données',
                    'Authentification et notifications',
                    'Publication du fichier APK',
                ],
            ],
            [
                'name' => 'Application Android + iOS',
                'icon' => 'ti ti-devices',
                'summary' => 'Un seul code, deux plateformes : Android et iOS, selon le périmètre du projet.',
                'price_from' => 1500000,
                'price_to' => 5000000,
                'features' => [
                    'Développement multiplateforme',
                    'Publication sur les stores',
                    'Notifications push',
                    'Maintenance évolutive',
                ],
            ],
            [
                'name' => 'Intelligence artificielle',
                'icon' => 'ti ti-cpu',
                'summary' => 'Chatbots, assistants virtuels et automatisations intelligentes pour votre activité.',
                'price_from' => 1000000,
                'features' => [
                    'Chatbots IA',
                    'Assistants virtuels',
                    'Automatisation intelligente',
                    'IA appliquée aux entreprises',
                ],
            ],
            [
                'name' => 'Hébergement web',
                'icon' => 'ti ti-server-2',
                'summary' => 'Pack Starter ou Business : hébergement, domaine, SSL et sauvegardes.',
                'price_from' => 40000,
                'price_to' => 75000,
                'unit' => 'an',
                'features' => [
                    'Hébergement rapide et sécurisé',
                    'Nom de domaine et certificat SSL',
                    'Sauvegardes automatiques',
                    'Comptes e-mail professionnels',
                ],
            ],
            [
                'name' => 'Maintenance',
                'icon' => 'ti ti-tool',
                'summary' => 'Un suivi régulier pour garder votre site sûr, à jour et performant.',
                'price_from' => 30000,
                'price_to' => 100000,
                'unit' => 'mois',
                'features' => [
                    'Mises à jour régulières',
                    'Sauvegardes sécurisées',
                    'Correction de bugs',
                    'Assistance technique continue',
                ],
            ],
            [
                'name' => 'Déploiement & DevOps',
                'icon' => 'ti ti-rocket',
                'summary' => 'Mise en production propre, automatisée et surveillée.',
                'price_from' => 150000,
                'features' => [
                    'Déploiement serveur et Cloud',
                    'Configuration CI/CD automatisée',
                    'Optimisation du cache',
                    'Haute disponibilité et sécurité',
                ],
            ],
            [
                'name' => 'Audit de sécurité & tests de charge',
                'icon' => 'ti ti-shield-check',
                'summary' => 'Je teste votre site comme un attaquant et je mesure sa tenue sous charge, avec un rapport clair et priorisé.',
                'price_from' => 75000,
                'price_to' => 200000,
                'unit' => 'audit',
                'features' => [
                    'Scénarios de charge et de stress avec K6',
                    'Analyse des vulnérabilités web (OWASP Top 10)',
                    'Contrôle SSL, en-têtes et configuration serveur',
                    'Rapport priorisé, correctifs et re-test',
                ],
            ],
            [
                'name' => 'Paiement sécurisé',
                'icon' => 'ti ti-credit-card',
                'summary' => 'Encaissez vos paiements en ligne avec les solutions adaptées au Bénin.',
                'price_from' => 100000,
                'features' => [
                    'Intégration API FedaPay',
                    'Mobile Money',
                    'Paiement par carte bancaire',
                    'Tests et mise en production',
                ],
            ],
        ];

        foreach ($services as $index => $service) {
            Service::updateOrCreate(
                ['slug' => \Illuminate\Support\Str::slug($service['name'])],
                $service + ['sort' => $index + 1, 'is_active' => true],
            );
        }
    }
}
