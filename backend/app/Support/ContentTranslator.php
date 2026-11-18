<?php

namespace App\Support;

class ContentTranslator
{
    private static ?array $map = null;

    /** Champs traduits par type de contenu. */
    private const FIELDS = [
        'experience' => ['role', 'company', 'period', 'description'],
        'education' => ['degree', 'school', 'period', 'description'],
        'skill' => ['name', 'category', 'level'],
        'service' => ['name', 'description', 'summary', 'price_label', 'tagline', 'features'],
        'faq' => ['question', 'answer'],
        'step' => ['title', 'description'],
        'testimonial' => ['role', 'company', 'quote'],
        'project' => ['title', 'summary', 'description', 'problem', 'solution', 'result', 'category'],
    ];

    public static function text(?string $value): ?string
    {
        if ($value === null || app()->getLocale() !== 'en') {
            return $value;
        }

        if (self::$map === null) {
            $path = lang_path('en-content.json');
            self::$map = is_file($path)
                ? (json_decode((string) file_get_contents($path), true) ?: [])
                : [];
        }

        $needle = str_replace("\r", '', $value);

        return self::$map[$needle] ?? $value;
    }

    /** @return array<string, mixed> */
    public static function model($model, string $type): array
    {
        $data = is_array($model) ? $model : $model->toArray();

        foreach (self::FIELDS[$type] ?? [] as $field) {
            if (! array_key_exists($field, $data)) {
                continue;
            }

            if (is_array($data[$field])) {
                $data[$field] = array_map(fn ($item) => is_string($item) ? self::text($item) : $item, $data[$field]);
            } else {
                $data[$field] = self::text($data[$field]);
            }
        }

        return $data;
    }

    /** @return array<int, array<string, mixed>> */
    public static function collection($models, string $type): array
    {
        return collect($models)->map(fn ($model) => self::model($model, $type))->all();
    }
}
