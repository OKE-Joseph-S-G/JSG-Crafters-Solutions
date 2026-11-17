<?php

namespace Database\Seeders;

use App\Models\Setting;
use App\Support\SiteSettings;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $overrides = [
            'about_title' => 'Un partenaire digital, pas seulement un prestataire',
            'about_text' => "Je m'appelle Gbènakpon Sèkloka Joseph OKE, développeur Full Stack passionné par le code propre et les interfaces qui inspirent confiance. JSG Crafters est le nom que je donne à cette exigence : des solutions web et mobiles fiables, pensées pour durer et adaptées au contexte béninois.\n\nJSG Crafters Solutions est aujourd'hui une marque d'entreprise en cours de création. Le portfolio que vous consultez en est la première vitrine : il présente mon parcours, mes réalisations et ma façon de travailler.",
            'hero_title' => 'Une architecture numérique pensée pour durer.',
            'hero_lead' => "Je conçois des sites, applications et systèmes sur mesure, avec la rigueur d'un bureau d'études et l'exigence d'un studio de design — pour des entreprises qui veulent être prises au sérieux en ligne.",
            'footer_note' => 'Architecte du digital · Développement web, mobile & IA',
        ];

        foreach (SiteSettings::DEFAULTS as $key => $value) {
            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $overrides[$key] ?? $value],
            );
        }

        SiteSettings::forget();
    }
}
