'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'dark_theme';

/*
 * The saved theme is applied to <html class="dark"> by an inline script in
 * src/app/layout.tsx before the page paints. This hook treats that class as
 * the source of truth, so the server render ("light") and the browser agree
 * during hydration and then update to the real theme.
 */
const subscribe = (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ['class']});
    return () => observer.disconnect();
};
const getSnapshot = (): Theme =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light';
const getServerSnapshot = (): Theme => 'light';

export const useTheme = () => {
    const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const toggleTheme = useCallback(() => {
        const next: Theme = getSnapshot() === 'dark' ? 'light' : 'dark';
        document.documentElement.classList.toggle('dark', next === 'dark');
        try {
            localStorage.setItem(STORAGE_KEY, next === 'dark' ? '1' : '0');
        } catch {
            // Storage can be blocked (private mode); the theme still works for this visit.
        }
    }, []);

    return {theme, toggleTheme};
};
