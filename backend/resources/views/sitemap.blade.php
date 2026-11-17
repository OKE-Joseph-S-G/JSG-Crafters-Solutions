<?php echo '<?xml version="1.0" encoding="UTF-8"?>'."\n"; ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
    @php
        $entries = [
            ['fr' => url('/'), 'en' => url('/en')],
            ['fr' => route('projects.index'), 'en' => route('projects.index.en')],
            ['fr' => route('journey'), 'en' => route('journey.en')],
            ['fr' => route('cv'), 'en' => route('cv.en')],
            ['fr' => route('legal'), 'en' => route('legal.en')],
        ];
    @endphp
    @foreach ($entries as $entry)
        <url>
            <loc>{{ $entry['fr'] }}</loc>
            <xhtml:link rel="alternate" hreflang="fr" href="{{ $entry['fr'] }}"/>
            <xhtml:link rel="alternate" hreflang="en" href="{{ $entry['en'] }}"/>
            <xhtml:link rel="alternate" hreflang="x-default" href="{{ $entry['fr'] }}"/>
            <changefreq>weekly</changefreq>
            <priority>{{ $loop->first ? '1.0' : '0.8' }}</priority>
        </url>
    @endforeach
    @foreach ($projects as $project)
        <url>
            <loc>{{ route('projects.show', $project) }}</loc>
            <xhtml:link rel="alternate" hreflang="fr" href="{{ route('projects.show', $project) }}"/>
            <xhtml:link rel="alternate" hreflang="en" href="{{ route('projects.show.en', $project) }}"/>
            <xhtml:link rel="alternate" hreflang="x-default" href="{{ route('projects.show', $project) }}"/>
            <changefreq>monthly</changefreq>
            <priority>0.7</priority>
        </url>
    @endforeach
</urlset>
