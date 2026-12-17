'use client';

import { useEffect, useRef, useState } from 'react';

export type HeadroomState = 'unfixed' | 'pinned' | 'unpinned';

/**
 * Hide the header when scrolling down and show it again when scrolling up
 * (replaces the react-headroom package, which does not support React 19).
 * Class names match src/Static/StyleSheets/headroom.css.
 */
export const useHeadroom = () => {
    const headerRef = useRef<HTMLDivElement>(null);
    const [state, setState] = useState<HeadroomState>('unfixed');
    const [height, setHeight] = useState<number | undefined>(undefined);

    useEffect(() => {
        const measure = () => setHeight(headerRef.current?.offsetHeight);
        measure();

        let lastY = window.scrollY;
        let ticking = false;

        const update = () => {
            ticking = false;
            const y = window.scrollY;
            const headerHeight = headerRef.current?.offsetHeight ?? 0;
            if (y <= 0) {
                setState('unfixed');
            } else if (y > lastY && y > headerHeight) {
                setState('unpinned');
            } else if (y < lastY) {
                setState('pinned');
            }
            lastY = y;
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        };

        window.addEventListener('scroll', onScroll, {passive: true});
        window.addEventListener('resize', measure);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', measure);
        };
    }, []);

    return {headerRef, state, height};
};
