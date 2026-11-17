export const countries = [
    { code: 'BJ', name: 'Bénin', dial: '+229' },
    { code: 'TG', name: 'Togo', dial: '+228' },
    { code: 'GH', name: 'Ghana', dial: '+233' },
    { code: 'NG', name: 'Nigeria', dial: '+234' },
    { code: 'CI', name: 'Côte d’Ivoire', dial: '+225' },
    { code: 'SN', name: 'Sénégal', dial: '+221' },
    { code: 'BF', name: 'Burkina Faso', dial: '+226' },
    { code: 'ML', name: 'Mali', dial: '+223' },
    { code: 'GN', name: 'Guinée', dial: '+224' },
    { code: 'CM', name: 'Cameroun', dial: '+237' },
    { code: 'GA', name: 'Gabon', dial: '+241' },
    { code: 'CG', name: 'Congo', dial: '+242' },
    { code: 'CD', name: 'RD Congo', dial: '+243' },
    { code: 'FR', name: 'France', dial: '+33' },
    { code: 'BE', name: 'Belgique', dial: '+32' },
    { code: 'CH', name: 'Suisse', dial: '+41' },
    { code: 'ES', name: 'Espagne', dial: '+34' },
    { code: 'DE', name: 'Allemagne', dial: '+49' },
    { code: 'IT', name: 'Italie', dial: '+39' },
    { code: 'GB', name: 'Royaume-Uni', dial: '+44' },
    { code: 'US', name: 'États-Unis', dial: '+1' },
    { code: 'CA', name: 'Canada', dial: '+1' },
    { code: 'MA', name: 'Maroc', dial: '+212' },
    { code: 'TN', name: 'Tunisie', dial: '+216' },
    { code: 'DZ', name: 'Algérie', dial: '+213' },
    { code: 'EG', name: 'Égypte', dial: '+20' },
    { code: 'ZA', name: 'Afrique du Sud', dial: '+27' },
];

export const DEFAULT_COUNTRY = 'BJ';

export function countryByCode(code) {
    return countries.find((item) => item.code === code) || countries[0];
}
