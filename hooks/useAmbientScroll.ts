"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";

/**
 * Drives the ambient background layer with scroll position using Framer Motion's
 * optimized scroll listener.
 *
 * Performance optimized:
 * - Uses Framer Motion's global scroll observer (no extra window listener)
 * - Targets a single cached DOM element
 * - Uses GPU-composited background-position
 */
export default function useAmbientScroll() {
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const bg = document.getElementById("ambient-bg");
        if (!bg) return;

        // 0.04 multiplier = moves very slowly relative to scroll (parallax depth)
        const yPos = 20 + latest * 0.04;
        bg.style.setProperty("--ambient-y", `${yPos}%`);
    });
}
