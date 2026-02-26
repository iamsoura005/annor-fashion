"use client";

import { useRef, useCallback } from "react";

/**
 * Magnetic proximity hover — elements subtly follow the cursor.
 *
 * Physics rule #3: elements respond before direct contact.
 * Feels alive. Keep movement extremely small (divider 30–40).
 * Luxury = restraint.
 *
 * Usage:
 *   const { ref, handlers } = useMagneticHover();
 *   <div ref={ref} {...handlers}>...</div>
 *
 * @param strength  How much the element moves. Lower = more subtle. Default: 30
 * @param resetMs   How long the reset transition takes in ms. Default: 600
 */
export default function useMagneticHover<T extends HTMLElement>(
    strength: number = 30,
    resetMs: number = 600
) {
    const ref = useRef<T>(null);

    const onMouseMove = useCallback(
        (e: React.MouseEvent) => {
            const el = ref.current;
            if (!el) return;

            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Tiny offset — luxury restraint
            el.style.transition = "transform 0.3s cubic-bezier(0.22,1,0.36,1)";
            el.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
        },
        [strength]
    );

    const onMouseLeave = useCallback(() => {
        const el = ref.current;
        if (!el) return;

        // Soft stop — spring back with friction, not instantly
        el.style.transition = `transform ${resetMs}ms cubic-bezier(0.22,1,0.36,1)`;
        el.style.transform = "translate(0px, 0px)";
    }, [resetMs]);

    return {
        ref,
        handlers: { onMouseMove, onMouseLeave },
    };
}
