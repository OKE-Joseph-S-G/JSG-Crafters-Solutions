<?php

namespace Database\Seeders;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Skill;
use Illuminate\Database\Seeder;

class JourneySeeder extends Seeder
{
    public function run(): void
    {
        $experiences = [
            [
                'role' => 'Développeur Full Stack — Web, Mobile & DevOps',
                'company' => 'JSG Crafters — projets personnels et missions',
                'period' => "2026 — Aujourd'hui",
                'description' => "Conception et livraison d’applications web et mobiles robustes, de l’architecture à la mise en production.\nIndustrialisation des livraisons : conteneurisation Docker, intégration et déploiement continus (CI/CD).\nSupervision, sauvegardes et alertes pour des services disponibles, observables et faciles à maintenir.\nAudits de sécurité applicative (OWASP Top 10) et durcissement des API avant chaque mise en ligne.\nCollaboration étroite avec le produit et le design pour transformer une idée en solution mesurable.",
            ],
            [
                'role' => 'Développeur Full Stack Junior',
                'company' => 'Projets académiques, collaborations et open source',
                'period' => "2024 — Aujourd'hui",
                'description' => "Développement de fonctionnalités full stack avec Laravel, React et bases de données SQL, du prototype à la livraison.\nAutomatisation des builds et des déploiements, avec mes premiers pipelines CI/CD et environnements isolés.\nContribution à des refontes de code : lisibilité, tests, revue de pair et réduction de la dette technique.\nCulture DevOps et sécurité au quotidien : Git Flow, documentation des déploiements, veille technique continue.",
            ],
        ];

        foreach ($experiences as $index => $experience) {
            Experience::updateOrCreate(
                ['sort' => $index + 1],
                $experience + ['sort' => $index + 1],
            );
        }

        $educations = [
            [
                'degree' => 'Diplôme d’une Licence en Système Informatique et Logiciel',
                'school' => 'Les Cours Sonou de Cotonou',
                'period' => "2026 — Aujourd'hui",
                'description' => "Conception graphique UX/UI · Gestion avancée de bases de données · Création d’applications desktop · Conception de sites web et mobiles · Techniques avancées de développement web.",
            ],
            [
                'degree' => 'BAC Série C',
                'school' => 'Cotonou, Bénin',
                'period' => '2023',
                'description' => 'Baccalauréat scientifique, série C.',
            ],
            [
                'degree' => 'Certification MOOC SecNum',
                'school' => 'Académie ANSSI',
                'period' => 'En cours',
                'description' => 'Formation aux fondamentaux de la cybersécurité et aux bonnes pratiques de sécurisation.',
            ],
        ];

        foreach ($educations as $index => $education) {
            Education::updateOrCreate(
                ['degree' => $education['degree'], 'school' => $education['school']],
                $education + ['sort' => $index + 1],
            );
        }

        $skills = [
            ['HTML5', 'Avancé', 'Frontend'],
            ['CSS / Tailwind / Bootstrap', 'Avancé', 'Frontend'],
            ['JavaScript', 'Avancé', 'Frontend'],
            ['React & React Native', 'Intermédiaire', 'Frontend'],
            ['Vue 3', 'Amateur', 'Frontend'],
            ['Inertia.js', 'Intermédiaire', 'Frontend'],
            ['Alpine.js', 'Amateur', 'Frontend'],
            ['PWA & Service Workers', 'Intermédiaire', 'Frontend'],
            ['PHP', 'Avancé', 'Backend'],
            ['Laravel', 'Avancé', 'Backend'],
            ['Symfony', 'Amateur', 'Backend'],
            ['Python', 'Avancé', 'Backend'],
            ['Django', 'Intermédiaire', 'Backend'],
            ['API REST & JWT', 'Intermédiaire', 'Backend'],
            ['Java', 'Avancé', 'Mobile'],
            ['Kotlin', 'Amateur', 'Mobile'],
            ['C++', 'Amateur', 'Mobile'],
            ['Electron', 'Amateur', 'Desktop'],
            ['MySQL / PostgreSQL / SQLite', 'Avancé', 'Données & outils'],
            ['GitHub', 'Avancé', 'Données & outils'],
            ['VS Code', 'Expert', 'Données & outils'],
            ['Android Studio', 'Amateur', 'Données & outils'],
            ['Docker', 'Intermédiaire', 'DevOps & infrastructure'],
            ['CI/CD — GitHub Actions', 'Intermédiaire', 'DevOps & infrastructure'],
            ['Linux & Nginx', 'Intermédiaire', 'DevOps & infrastructure'],
            ['Supervision & observabilité', 'Intermédiaire', 'DevOps & infrastructure'],
            ['Sauvegardes & restauration', 'Intermédiaire', 'DevOps & infrastructure'],
            ['Git', 'Intermédiaire', 'DevOps & infrastructure'],
            ['Audits de sécurité applicative', 'Intermédiaire', 'Cybersécurité'],
            ['Pentest assisté par IA', 'Intermédiaire', 'Cybersécurité'],
            ['Sécurisation OWASP Top 10', 'Intermédiaire', 'Cybersécurité'],
            ['UI/UX Design', 'Avancé', 'Design & UX'],
            ['Design system & accessibilité', 'Intermédiaire', 'Design & UX'],
            ['Prototypage & wireframes', 'Intermédiaire', 'Design & UX'],
        ];

        foreach ($skills as $index => [$name, $level, $category]) {
            Skill::updateOrCreate(
                ['name' => $name],
                ['level' => $level, 'category' => $category, 'sort' => $index + 1],
            );
        }
    }
}
