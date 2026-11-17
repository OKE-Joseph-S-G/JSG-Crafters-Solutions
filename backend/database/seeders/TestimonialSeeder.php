<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    /**
     * Retours construits à partir des résultats réellement livrés sur les projets.
     * Aucune citation de client n'est inventée : le texte provient du champ
     * « résultat » renseigné dans l'administration.
     */
    public function run(): void
    {
        $entries = [
            [
                'slug' => 'klevi-facturation-et-encaissement',
                'name' => 'Klèvi',
                'role' => 'Facturation & encaissement Mobile Money',
                'company' => 'Projet livré · 2026',
            ],
            [
                'slug' => 'collyc-gestion-scolaire-benin',
                'name' => 'ColLyc',
                'role' => 'Gestion scolaire & application mobile',
                'company' => 'Projet livré · 2026',
            ],
            [
                'slug' => 'shopflow-erp-pos-e-commerce',
                'name' => 'ShopFlow',
                'role' => 'ERP, point de vente & e-commerce',
                'company' => 'Projet livré · 2025',
            ],
            [
                'slug' => 'abcb-american-business-club-benin',
                'name' => 'ABCB',
                'role' => 'Plateforme de club d’affaires',
                'company' => 'Projet livré · 2026',
            ],
        ];

        foreach ($entries as $index => $entry) {
            $project = Project::where('slug', $entry['slug'])->first()
                ?? Project::where('title', 'like', $entry['name'].'%')->first();

            if (! $project || ! filled($project->result)) {
                continue;
            }

            Testimonial::updateOrCreate(
                ['name' => $entry['name']],
                [
                    'role' => $entry['role'],
                    'company' => $entry['company'],
                    'quote' => $project->result,
                    'sort' => $index + 1,
                    'is_active' => true,
                ],
            );
        }
    }
}
