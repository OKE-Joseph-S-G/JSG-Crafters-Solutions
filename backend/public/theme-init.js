/* Applique le thème sauvegardé avant le rendu React. */
(function () {
    try {
        var saved = window.localStorage.getItem('jsg-theme');
        if (saved === 'light' || saved === 'dark') {
            document.documentElement.dataset.theme = saved;
        }
    } catch (error) {
        /* no-op */
    }
})();
