<?php

/**
 * Génère les couvertures SVG des projets qui n'ont pas de captures d'écran.
 *
 * Usage (depuis le dossier backend) : php scripts/generate-project-covers.php
 */

$root = dirname(__DIR__);
$target = $root . '/public/images/projects/covers';

if (! is_dir($target)) {
    mkdir($target, 0775, true);
}

$projects = [
    ['slug' => 'klevi-facturation-et-encaissement', 'title' => 'Klèvi', 'subtitle' => 'Facturation & encaissement Mobile Money', 'kicker' => 'SaaS · 2026', 'tech' => 'PHP · MySQL · PWA · Web Push', 'glow' => 'left'],
    ['slug' => 'collyc-gestion-scolaire-benin', 'title' => 'ColLyc', 'subtitle' => 'Gestion des collèges & lycées du Bénin', 'kicker' => 'Plateforme · 2026', 'tech' => 'Laravel 13 · Vue 3 · React Native', 'glow' => 'right'],
    ['slug' => 'shopflow-erp-pos-e-commerce', 'title' => 'ShopFlow', 'subtitle' => 'ERP, point de vente & e-commerce', 'kicker' => 'SaaS · 2025', 'tech' => 'Django · Python · MySQL', 'glow' => 'left'],
    ['slug' => 'abcb-american-business-club-benin', 'title' => 'ABCB', 'subtitle' => 'American Business Club Bénin', 'kicker' => 'Plateforme · 2026', 'tech' => 'React · Inertia · FedaPay · PWA', 'glow' => 'right'],
    ['slug' => 'autoprocure-plateforme-achats', 'title' => 'Autoprocure', 'subtitle' => 'Plateforme de procurement', 'kicker' => 'Application · 2025', 'tech' => 'Symfony · React · PostgreSQL', 'glow' => 'left'],
    ['slug' => 'gestion-des-materiels-municipaux', 'title' => 'Matériels Municipaux', 'subtitle' => 'Inventaire & rapports analytiques', 'kicker' => 'Application · 2026', 'tech' => 'Laravel · React · MySQL', 'glow' => 'right'],
    ['slug' => 'arconseil-cabinet-de-conseil', 'title' => 'Arconseil', 'subtitle' => 'Cabinet de conseil panafricain', 'kicker' => 'Site vitrine · 2026', 'tech' => 'HTML5 · CSS3 · JavaScript', 'glow' => 'left'],
    ['slug' => 'maderas-lenas-e-commerce-biomasse', 'title' => 'Maderas & Leñas', 'subtitle' => 'E-commerce biomasse multilingue', 'kicker' => 'E-commerce · 2026', 'tech' => 'Laravel 11 · Alpine.js · MySQL', 'glow' => 'right'],
    ['slug' => 'restaurant-commande-par-qr', 'title' => 'Restaurant QR', 'subtitle' => 'Commande en salle par QR code', 'kicker' => 'Application · 2026', 'tech' => 'React 19 · Vite · PWA · PHP', 'glow' => 'left'],
    ['slug' => 'gestion-boutique-stock-et-commandes', 'title' => 'Gestion Boutique', 'subtitle' => 'Stock, commandes & espace client', 'kicker' => 'Application · 2025', 'tech' => 'PHP · MySQL · Bootstrap 5', 'glow' => 'right'],
    ['slug' => 'aria-taskforge-outils-desktop', 'title' => 'ARIA & TaskForge', 'subtitle' => 'Outils desktop Electron', 'kicker' => 'Desktop · 2025', 'tech' => 'Electron · JavaScript · SQLite', 'glow' => 'left'],
    ['slug' => 'linktree-personnel', 'title' => 'Linktree', 'subtitle' => 'Carte de visite numérique', 'kicker' => 'Page web · 2025', 'tech' => 'HTML5 · CSS3 · JavaScript', 'glow' => 'right'],
];

function wrapTitle(string $text, int $maxChars): array
{
    $words = preg_split('/\s+/', trim($text));
    $lines = [];
    $current = '';

    foreach ($words as $word) {
        $candidate = $current === '' ? $word : $current . ' ' . $word;

        if (mb_strlen($candidate) <= $maxChars) {
            $current = $candidate;
        } else {
            if ($current !== '') {
                $lines[] = $current;
            }
            $current = $word;
        }
    }

    if ($current !== '') {
        $lines[] = $current;
    }

    return $lines;
}

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_XML1, 'UTF-8');
}

foreach ($projects as $index => $project) {
    $titleLines = wrapTitle($project['title'], 18);
    $fontSize = count($titleLines) > 2 ? 62 : 76;
    $lineHeight = (int) round($fontSize * 1.08);
    $blockHeight = count($titleLines) * $lineHeight;
    $startY = 330 - (int) round(($blockHeight - $lineHeight) / 2);

    $glowX = $project['glow'] === 'left' ? 340 : 860;
    $glowY = 210;

    $lineMarkup = '';
    foreach ($titleLines as $i => $line) {
        $y = $startY + ($i * $lineHeight);
        $lineMarkup .= '        <text x="96" y="' . $y . '" class="title">' . e($line) . '</text>' . "\n";
    }

    $tech = e($project['tech']);
    $safeTitle = e($project['title']);
    $safeSubtitle = e($project['subtitle']);
    $subtitleY = $startY + $blockHeight + 52;

    $svg = <<<SVG
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750" role="img" aria-label="{$safeTitle} — {$safeSubtitle}">
    <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#08080a"/>
            <stop offset="55%" stop-color="#0d0c0b"/>
            <stop offset="100%" stop-color="#050506"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#c9a227" stop-opacity="0.34"/>
            <stop offset="55%" stop-color="#a8852f" stop-opacity="0.10"/>
            <stop offset="100%" stop-color="#a8852f" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#f4e3b2"/>
            <stop offset="45%" stop-color="#d4af37"/>
            <stop offset="100%" stop-color="#9c7a2c"/>
        </linearGradient>
        <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#c9a227" stroke-opacity="0.055" stroke-width="1"/>
        </pattern>
        <style>
            .kicker { font-family: 'Segoe UI', Arial, sans-serif; font-size: 17px; letter-spacing: 5px; fill: #c9a227; font-weight: 600; text-transform: uppercase; }
            .title { font-family: Georgia, 'Times New Roman', serif; font-size: {$fontSize}px; fill: #f6f1e7; font-weight: 700; letter-spacing: -1px; }
            .subtitle { font-family: 'Segoe UI', Arial, sans-serif; font-size: 25px; fill: #b9b1a3; }
            .tech { font-family: 'Segoe UI', Arial, sans-serif; font-size: 16px; letter-spacing: 1.4px; fill: #8f887c; text-transform: uppercase; }
            .mono { font-family: Georgia, serif; font-size: 240px; fill: url(#gold); opacity: 0.055; font-weight: 700; }
            .index { font-family: 'Segoe UI', Arial, sans-serif; font-size: 15px; letter-spacing: 3px; fill: #6f695f; }
        </style>
    </defs>

    <rect width="1200" height="750" fill="url(#bg)"/>
    <rect width="1200" height="750" fill="url(#grid)"/>
    <circle cx="{$glowX}" cy="{$glowY}" r="480" fill="url(#glow)"/>

    <text x="760" y="560" class="mono">JSG</text>

    <rect x="28" y="28" width="1144" height="694" fill="none" stroke="#c9a227" stroke-opacity="0.18" stroke-width="1"/>
    <path d="M28 112 L28 28 L112 28" fill="none" stroke="#c9a227" stroke-opacity="0.55" stroke-width="2"/>
    <path d="M1172 638 L1172 722 L1088 722" fill="none" stroke="#c9a227" stroke-opacity="0.55" stroke-width="2"/>

    <text x="96" y="98" class="kicker">{$project['kicker']}</text>
    <rect x="96" y="188" width="64" height="3" fill="url(#gold)"/>

{$lineMarkup}
    <text x="96" y="{$subtitleY}" class="subtitle">{$safeSubtitle}</text>

    <line x1="96" y1="636" x2="1104" y2="636" stroke="#c9a227" stroke-opacity="0.16"/>
    <text x="96" y="680" class="tech">{$tech}</text>
    <text x="1104" y="680" text-anchor="end" class="index">JSG CRAFTERS · {%02d}</text>
</svg>

SVG;

    $svg = str_replace('{%02d}', sprintf('%02d', $index + 1), $svg);

    file_put_contents($target . '/' . $project['slug'] . '.svg', $svg);
    echo "Generated covers/{$project['slug']}.svg\n";
}

echo "Done.\n";
