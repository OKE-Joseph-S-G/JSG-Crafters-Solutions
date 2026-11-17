<?php

namespace App\Support;

class Countries
{
    /** code => [nom, indicatif] */
    public const ALL = [
        'BJ' => ['Bénin', '+229'],
        'TG' => ['Togo', '+228'],
        'GH' => ['Ghana', '+233'],
        'NG' => ['Nigeria', '+234'],
        'CI' => ['Côte d’Ivoire', '+225'],
        'SN' => ['Sénégal', '+221'],
        'BF' => ['Burkina Faso', '+226'],
        'ML' => ['Mali', '+223'],
        'GN' => ['Guinée', '+224'],
        'CM' => ['Cameroun', '+237'],
        'GA' => ['Gabon', '+241'],
        'CG' => ['Congo', '+242'],
        'CD' => ['RD Congo', '+243'],
        'FR' => ['France', '+33'],
        'BE' => ['Belgique', '+32'],
        'CH' => ['Suisse', '+41'],
        'ES' => ['Espagne', '+34'],
        'DE' => ['Allemagne', '+49'],
        'IT' => ['Italie', '+39'],
        'GB' => ['Royaume-Uni', '+44'],
        'US' => ['États-Unis', '+1'],
        'CA' => ['Canada', '+1'],
        'MA' => ['Maroc', '+212'],
        'TN' => ['Tunisie', '+216'],
        'DZ' => ['Algérie', '+213'],
        'EG' => ['Égypte', '+20'],
        'ZA' => ['Afrique du Sud', '+27'],
    ];

    public static function name(string $code): string
    {
        return self::ALL[$code][0] ?? $code;
    }

    public static function dial(string $code): string
    {
        return self::ALL[$code][1] ?? '';
    }

    public static function label(string $code): string
    {
        return self::name($code).' ('.self::dial($code).')';
    }

    /** @return array<int, array{code: string, name: string, dial: string}> */
    public static function options(): array
    {
        $options = [];

        foreach (self::ALL as $code => [$name, $dial]) {
            $options[] = ['code' => $code, 'name' => $name, 'dial' => $dial];
        }

        usort($options, fn ($a, $b) => strcmp($a['name'], $b['name']));

        return $options;
    }
}
