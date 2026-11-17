<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#1a1c1a">

    @php
        $site = array_map(
            fn ($value) => is_string($value) ? \App\Support\ContentTranslator::text($value) : $value,
            \App\Support\SiteSettings::all(),
        );
        $baseUrl = rtrim(url('/'), '/');
        $currentPath = request()->getPathInfo() ?: '/';
        $isEn = str_starts_with($currentPath, '/en');
        $frPath = $isEn ? (substr($currentPath, 3) ?: '/') : $currentPath;
        $enPath = $isEn ? $currentPath : '/en'.($currentPath === '/' ? '' : $currentPath);
        $socialImage = $site['about_image'] ?: '/images/about_me.jpg';

        if (! str_starts_with($socialImage, 'http') && ! str_starts_with($socialImage, '//')) {
            $socialImage = $baseUrl.'/'.ltrim($socialImage, '/');
        }

        $personId = $baseUrl.'/#person';
        $serviceId = $baseUrl.'/#service';
        $sameAs = array_values(array_filter([
            $site['github'] ?? null,
            $site['linkedin'] ?? null,
            $site['facebook'] ?? null,
            $site['x'] ?? null,
        ]));

        $structuredData = [
            '@context' => 'https://schema.org',
            '@graph' => [
                [
                    '@type' => 'Person',
                    '@id' => $personId,
                    'name' => $site['creator_name'],
                    'jobTitle' => \App\Support\ContentTranslator::text('Développeur Full Stack — Web, Mobile & DevOps'),
                    'description' => $site['about_text'],
                    'url' => $baseUrl,
                    'image' => $socialImage,
                    'email' => 'mailto:'.$site['email'],
                    'telephone' => $site['phone'],
                    'address' => [
                        '@type' => 'PostalAddress',
                        'addressLocality' => 'Cotonou',
                        'addressCountry' => 'BJ',
                    ],
                    'knowsAbout' => [
                        'Laravel', 'React', 'Vue.js', 'React Native', 'DevOps', 'Sécurité applicative',
                        'Intelligence artificielle',
                    ],
                    'sameAs' => $sameAs,
                ],
                [
                    '@type' => 'ProfessionalService',
                    '@id' => $serviceId,
                    'name' => $site['brand_name'],
                    'description' => $site['seo_description'],
                    'url' => $baseUrl,
                    'image' => $socialImage,
                    'telephone' => $site['phone'],
                    'email' => $site['email'],
                    'priceRange' => '150 000 – 800 000 FCFA',
                    'areaServed' => [
                        ['@type' => 'Country', 'name' => 'Bénin'],
                        ['@type' => 'Place', 'name' => 'Afrique de l’Ouest'],
                    ],
                    'address' => [
                        '@type' => 'PostalAddress',
                        'addressLocality' => 'Cotonou',
                        'addressCountry' => 'BJ',
                    ],
                    'founder' => ['@id' => $personId],
                    'sameAs' => $sameAs,
                ],
                [
                    '@type' => 'WebSite',
                    '@id' => $baseUrl.'/#website',
                    'url' => $baseUrl,
                    'name' => $site['brand_name'],
                    'inLanguage' => 'fr-BJ',
                    'publisher' => ['@id' => $personId],
                ],
            ],
        ];
    @endphp

    <title inertia>{{ $site['seo_title'] }}</title>
    <meta data-inertia="description" name="description" content="{{ $site['seo_description'] }}">
    <meta name="robots" content="index,follow">
    <link data-inertia="canonical" rel="canonical" href="{{ url()->current() }}">
    <link data-inertia="alternate-fr" rel="alternate" hreflang="fr" href="{{ $baseUrl.$frPath }}">
    <link data-inertia="alternate-en" rel="alternate" hreflang="en" href="{{ $baseUrl.$enPath }}">
    <link data-inertia="alternate-x-default" rel="alternate" hreflang="x-default" href="{{ $baseUrl.$frPath }}">

    <meta data-inertia="og:type" property="og:type" content="website">
    <meta data-inertia="og:site_name" property="og:site_name" content="{{ $site['brand_name'] }}">
    <meta data-inertia="og:locale" property="og:locale" content="fr_FR">
    <meta data-inertia="og:title" property="og:title" content="{{ $site['seo_title'] }}">
    <meta data-inertia="og:description" property="og:description" content="{{ $site['seo_description'] }}">
    <meta data-inertia="og:url" property="og:url" content="{{ $baseUrl }}">
    <meta data-inertia="og:image" property="og:image" content="{{ $socialImage }}">
    <meta data-inertia="og:image:alt" property="og:image:alt" content="{{ $site['creator_name'] }} — {{ $site['brand_name'] }}">

    <meta data-inertia="twitter:card" name="twitter:card" content="summary_large_image">
    <meta data-inertia="twitter:title" name="twitter:title" content="{{ $site['seo_title'] }}">
    <meta data-inertia="twitter:description" name="twitter:description" content="{{ $site['seo_description'] }}">
    <meta data-inertia="twitter:image" name="twitter:image" content="{{ $socialImage }}">

    <script type="application/ld+json">
        {!! json_encode($structuredData, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) !!}
    </script>

    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont/tabler-icons.min.css">

    <script src="/theme-init.js"></script>

    @vite(['src/css/app.css', 'src/js/app.jsx'])
    @inertiaHead
</head>
<body>
    @inertia
</body>
</html>
