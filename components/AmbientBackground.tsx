"use client";

import useAmbientScroll from "@/hooks/useAmbientScroll";
import styles from "./AmbientBackground.module.css";

/**
 * Fixed full-screen layer that provides the ambient depth effect.
 *
 * Lives behind all content (z-index: -1).
 * Reacts to:
 *   1. Scroll → gradient origin shifts slowly (→ depth parallax)
 *   2. Hero image color → --ambient-color CSS var set by Hero.tsx
 *   3. Dark/light theme → CSS var opacity differences
 *
 * Render this ONCE in layout, above all other children.
 */
export default function AmbientBackground() {
    useAmbientScroll();

    return <div id="ambient-bg" className={styles.ambient} aria-hidden="true" />;
}
