"use client";

import { useEffect } from "react";

/**
 * Drives the ambient background layer with scroll position.
 *
 * Moves the gradient origin slightly slower than page content,
 * creating a subtle parallax depth effect — like light shifting in a gallery.
 *
 * Performance safe:
 * - Only fires on scroll (no rAF loop)
 * - Targets a single cached DOM element
 * - Uses GPU-composited background-position
 */
export default function useAmbientScroll() {
    useEffect(() => {
        const bg = document.getElementById("ambient-bg");
        if (!bg) return;

        let ticking = false;

        const handleScroll = () => {
            if (ticking) return;
            // requestAnimationFrame batches the DOM write to the next paint
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                // 0.04 multiplier = moves very slowly relative to scroll (parallax depth)
                const yPos = 20 + scrollY * 0.04;
                bg.style.setProperty("--ambient-y", `${yPos}%`);
                ticking = false;
            });
            ticking = true;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
}
