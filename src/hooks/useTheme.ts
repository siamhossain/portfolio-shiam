import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'dark_theme';

/**
 * The saved theme is applied by an inline script in public/index.html
 * before React loads (so dark-mode visitors never see a light flash).
 * This hook reads that state and keeps <html class="dark"> and
 * localStorage in sync when the user toggles.
 */
const readInitialTheme = (): Theme =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light';

export const useTheme = () => {
    const [theme, setTheme] = useState<Theme>(readInitialTheme);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        try {
            localStorage.setItem(STORAGE_KEY, theme === 'dark' ? '1' : '0');
        } catch {
            // Storage can be blocked (private mode); the theme still works for this visit.
        }
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
    }, []);

    return { theme, toggleTheme };
};
