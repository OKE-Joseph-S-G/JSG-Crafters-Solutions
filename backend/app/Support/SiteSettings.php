<?php

namespace App\Support;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Throwable;

class SiteSettings
{
    /**
     * Clés contenant une image : elles sont toujours renvoyées sous forme d'URL
     * utilisable directement par le navigateur.
     *
     * @var array<int, string>
     */
    private const IMAGE_KEYS = ['about_image', 'about_image_back', 'avatar_image'];

    /**
     * Valeurs par défaut : le site reste fonctionnel même sans base de données.
     *
     * @var array<string, string>
     */
    public const DEFAULTS = [
        'brand_name' => 'JSG Crafters',
        'brand_tagline' => 'From idea to code.',
        'creator_name' => 'Gbènakpon Sèkloka Joseph OKE',
        'creator_title' => 'Créateur de JSG Crafters Solutions',
        'company_status' => "JSG Crafters Solutions est une marque d'entreprise en cours de création.",
        'hero_eyebrow' => 'Développeur Full Stack · Solutions digitales',
        'hero_title' => 'Une architecture numérique pensée pour durer.',
        'hero_lead' => "Je conçois des sites, applications et systèmes sur mesure, avec la rigueur d'un bureau d'études et l'exigence d'un studio de design — pour des entreprises qui veulent être prises au sérieux en ligne.",
        'about_title' => 'Un partenaire digital, pas seulement un prestataire',
        'about_text' => "Je m'appelle Gbènakpon Sèkloka Joseph OKE, développeur Full Stack passionné par le code propre et les interfaces qui inspirent confiance. JSG Crafters est le nom que je donne à cette exigence : des solutions web et mobiles fiables, pensées pour durer et adaptées au contexte béninois.",
        'about_image' => '/images/about_me.jpg',
        'about_image_back' => '',
        'avatar_image' => '/images/avatar.jpg',
        'email' => 'gbesekjosoke2006@gmail.com',
        'phone' => '+229 01 59 88 57 34',
        'phone_alt' => '+229 01 43 17 16 12',
        'whatsapp' => '2290143171612',
        'location' => 'Cotonou, Bénin',
        'github' => 'https://github.com/OKE-Joseph-S-G',
        'linkedin' => 'https://www.linkedin.com/in/gb%C3%A8nakpon-s%C3%A8kloka-joseph-oke-6b446a368',
        'facebook' => 'https://www.facebook.com/gayver.joseph',
        'x' => 'https://x.com/JoJoGayver',
        'seo_title' => 'JSG Crafters — Sites web, applications & IA sur mesure',
        'seo_description' => "Portfolio de Gbènakpon Sèkloka Joseph OKE, développeur Full Stack. Sites web, applications mobiles, systèmes de gestion et solutions IA sur mesure au Bénin.",
        'cv_url' => '/documents/CV-Joseph-OKE.pdf',
        'booking_url' => '',
        'availability_text' => 'Disponible pour de nouveaux projets — réponse sous 24 h',
        'footer_note' => 'Architecte du digital · Développement web, mobile & IA',
        'notification_email' => 'gbesekjosoke2006@gmail.com',
    ];

    /**
     * @return array<string, string>
     */
    public static function all(): array
    {
        try {
            if (! Schema::hasTable('settings')) {
                return self::DEFAULTS;
            }

            $stored = Cache::rememberForever('site_settings', function () {
                return DB::table('settings')->pluck('value', 'key')->all();
            });

            $settings = array_merge(self::DEFAULTS, array_filter($stored, fn ($value) => $value !== null));

            foreach (self::IMAGE_KEYS as $key) {
                $settings[$key] = self::imageUrl($settings[$key] ?? null);
            }

            return $settings;
        } catch (Throwable) {
            return self::DEFAULTS;
        }
    }

    /**
     * Transforme un chemin stocké (ex. « site/photo.jpg ») en URL publique
     * (« /storage/site/photo.jpg »). Les URL absolues et les fichiers livrés
     * avec l'application (ex. « /images/avatar.jpg ») sont laissés intacts.
     */
    public static function imageUrl(?string $value): string
    {
        $value = trim((string) $value);

        if ($value === '') {
            return '';
        }

        if (str_starts_with($value, '/') || str_starts_with($value, '//') || str_starts_with($value, 'data:')) {
            return $value;
        }

        if (preg_match('#^[a-z][a-z0-9+.-]*:#i', $value) === 1) {
            return $value;
        }

        $url = Storage::disk('public')->url($value);
        $path = parse_url($url, PHP_URL_PATH);

        // On renvoie une URL relative : elle reste valide quel que soit le
        // domaine ou le protocole utilisé pour consulter le site.
        return is_string($path) && $path !== '' ? $path : $url;
    }

    public static function get(string $key, ?string $default = null): ?string
    {
        return self::all()[$key] ?? $default;
    }

    public static function forget(): void
    {
        Cache::forget('site_settings');
    }
}
