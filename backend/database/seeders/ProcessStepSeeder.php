<?php

namespace Database\Seeders;

use App\Models\ProcessStep;
use Illuminate\Database\Seeder;

class ProcessStepSeeder extends Seeder
{
    public function run(): void
    {
        $steps = [
            [
                'title' => 'Écoute du besoin',
                'description' => "Analyse de votre activité, de vos objectifs et de votre audience pour définir une direction claire.",
            ],
            [
                'title' => 'Conception',
                'description' => 'Structure du site, expérience utilisateur, identité visuelle et organisation du contenu.',
            ],
            [
                'title' => 'Développement',
                'description' => 'Réalisation technique avec des solutions robustes, rapides et faciles à administrer.',
            ],
            [
                'title' => 'Lancement & suivi',
                'description' => 'Mise en ligne, optimisation et accompagnement pour garantir une évolution durable.',
            ],
        ];

        foreach ($steps as $index => $step) {
            ProcessStep::updateOrCreate(
                ['title' => $step['title']],
                $step + ['sort' => $index + 1],
            );
        }
    }
}
