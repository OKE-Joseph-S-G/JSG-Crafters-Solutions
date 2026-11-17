<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $faqs = [
            [
                'question' => 'Quels sont vos délais moyens de livraison ?',
                'answer' => 'Pour un site vitrine, comptez entre 10 et 15 jours. Pour des applications complexes ou un e-commerce, les délais varient de 4 à 8 semaines selon les fonctionnalités souhaitées.',
            ],
            [
                'question' => 'Proposez-vous une maintenance après le lancement ?',
                'answer' => 'Oui. Des forfaits de maintenance mensuelle sont disponibles pour garantir la sécurité, les mises à jour techniques et les petites modifications de contenu.',
            ],
            [
                'question' => 'Mes données sont-elles sécurisées ?',
                'answer' => 'La sécurité est une priorité : certificat SSL (HTTPS), validation stricte des formulaires, sauvegardes et bonnes pratiques de développement pour protéger vos bases de données.',
            ],
            [
                'question' => 'Puis-je modifier le contenu de mon site moi-même ?',
                'answer' => 'Absolument. Chaque projet est livré avec un espace d’administration intuitif qui vous permet de gérer vos textes, vos images et vos demandes de contact sans connaissances techniques.',
            ],
            [
                'question' => 'Comment se passe le paiement ?',
                'answer' => 'Généralement, un acompte de 40 % est demandé au lancement, 30 % après validation de la maquette, et le solde de 30 % lors de la mise en ligne finale.',
            ],
            [
                'question' => 'Travaillez-vous avec des clients hors du Bénin ?',
                'answer' => 'Oui. Le travail se fait à distance avec des points réguliers en visioconférence ou par WhatsApp. Les fuseaux horaires et les moyens de paiement sont adaptés au projet.',
            ],
        ];

        foreach ($faqs as $index => $faq) {
            Faq::updateOrCreate(
                ['question' => $faq['question']],
                $faq + ['sort' => $index + 1, 'is_active' => true],
            );
        }
    }
}
