import { useEffect, useState } from 'react';

function readStoredTheme() {
    if (typeof document === 'undefined') {
        return 'dark';
    }

    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export default function ThemeToggle() {
    const [theme, setTheme] = useState(readStoredTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;

        try {
            window.localStorage.setItem('jsg-theme', theme);
        } catch {
            // Storage can be unavailable (private mode); the toggle still works for this session.
        }
    }, [theme]);

    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const label = nextTheme === 'light' ? 'Passer au thème clair' : 'Passer au thème sombre';

    return (
        <button
            type="button"
            className="themeToggle"
            onClick={() => setTheme(nextTheme)}
            aria-label={label}
            title={label}
        >
            <i className={`ti ${theme === 'dark' ? 'ti-sun' : 'ti-moon'}`} aria-hidden="true" />
        </button>
    );
}
