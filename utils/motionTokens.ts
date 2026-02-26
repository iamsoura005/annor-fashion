/**
 * ─── LUXURY UI PHYSICS TOKENS ───────────────────────────────────────────────
 *
 * Single source of truth for all motion in ANOOUR.
 * Every animation, transition, hover, and spring references this file.
 * Consistency = realism. Realism = premium perception.
 */

// ── 1. Universal easing curve ────────────────────────────────────────────────
// slow start → natural accel → soft landing
// Used by Apple, Aesop, COS, almost every luxury digital experience
export const physics = {
    /** Primary luxury ease — use on 95% of transitions */
    ease: [0.22, 1, 0.36, 1] as const,
    /** Expo out — for reveals that need decisiveness */
    easeOutExpo: [0.19, 1, 0.22, 1] as const,
    /** Smooth, gentle — for color/opacity shifts */
    easeSmooth: [0.25, 0.1, 0.25, 1] as const,

    // ── Durations ────────────────────────────────────────────────────────────
    /** Hover/micro-interactions — weighted, not instant */
    hoverDuration: 0.45,
    /** Section reveals, card entrances */
    revealDuration: 0.7,
    /** Hero entrances — cinematic */
    heroDuration: 1.2,
    /** Color/filter transitions — slow, luxurious */
    themeDuration: 0.6,

    // ── 4. Soft stop spring — simulates friction, not bounce ─────────────────
    // stiffness 120, damping 18, mass 0.8 = natural deceleration with micro settle
    spring: {
        type: "spring",
        stiffness: 120,
        damping: 18,
        mass: 0.8,
    } as const,

    /** Heavier spring for larger elements (cards, modals) */
    springHeavy: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        mass: 1.2,
    } as const,

    // ── 7. Stagger — humans expect sequential, not simultaneous ──────────────
    /** Between siblings in a list (title → body → button) */
    staggerChildren: 0.08,
    /** Delay between parent appearing and children starting */
    delayChildren: 0.1,
} as const;

// ── Theme-adaptive durations (dark = slower = cinematic) ─────────────────────
export const motionDurations = {
    /** Standard page/section reveals */
    default: { light: 0.7, dark: 0.9 },
    /** Hero entrance — already cinematic */
    hero: { light: 1.2, dark: 1.5 },
    /** Fast micro-interactions (badge, icon) */
    micro: { light: 0.3, dark: 0.35 },
    /** Scroll-driven parallax */
    scroll: { light: 0.6, dark: 0.8 },
} as const;

export type MotionKey = keyof typeof motionDurations;

/**
 * Returns the correct duration for the current theme.
 * Falls back to "light" if theme is undefined (SSR safety).
 */
export function getMotionDuration(
    theme: "light" | "dark" | undefined,
    key: MotionKey = "default"
): number {
    const t = theme ?? "light";
    return motionDurations[key][t];
}

// ── 10. Micro-randomness — removes robotic perfect symmetry ──────────────────
/**
 * Returns a tiny random delay offset (±15ms max).
 * Makes staggered lists feel human, not mechanical.
 * Use sparingly — only on lists of 3+ items.
 */
export function humanDelay(base: number = 0): number {
    return base + (Math.random() * 0.03 - 0.015);
}

// Keep eases export for backward compatibility
export const eases = {
    outExpo: physics.easeOutExpo,
    outSmooth: physics.easeSmooth,
    spring: physics.ease,
};
