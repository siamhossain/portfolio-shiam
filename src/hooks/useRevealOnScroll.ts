'use client';

import { useEffect } from 'react';

/**
 * Fades sections in as they scroll into view.
 * Skipped when the visitor prefers reduced motion or the browser lacks IntersectionObserver.
 */
export const useRevealOnScroll = (selector = ".section-padding") => {
    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") return;
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

        const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {threshold: 0.08}
        );
        elements.forEach((element) => {
            element.classList.add("reveal");
            observer.observe(element);
        });
        return () => observer.disconnect();
    }, [selector]);
};
