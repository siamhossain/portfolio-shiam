'use client';

import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";

/** Renders nothing; adds the fade-in-on-scroll behaviour to the page's sections. */
const RevealOnScroll = () => {
    useRevealOnScroll();
    return null;
};

export default RevealOnScroll;
