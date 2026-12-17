'use client';

import { useEffect, useState } from 'react';

/** Returns the id of the section currently in the middle of the screen. */
export const useActiveSection = (ids: string[]) => {
    const [active, setActive] = useState<string>("");
    const key = ids.join(",");

    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            // A thin band across the middle of the viewport.
            {rootMargin: "-45% 0px -50% 0px"}
        );
        key.split(",").forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });
        return () => observer.disconnect();
    }, [key]);

    return active;
};
