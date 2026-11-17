export const projectCategories = [
    { value: 'web', label: 'Web' },
    { value: 'mobile', label: 'Mobile' },
    { value: 'desktop', label: 'Desktop' },
];

export const categoryLabels = {
    web: 'Web',
    mobile: 'Mobile',
    desktop: 'Desktop',
    design: 'Design',
};

export const categoryLongLabels = {
    web: 'Projet web',
    mobile: 'Application mobile',
    desktop: 'Application desktop',
    design: 'Projet design',
};

export function categoryLabel(value) {
    return categoryLabels[value] || value || 'Projet';
}

export function categoryLongLabel(value) {
    return categoryLongLabels[value] || 'Projet';
}
