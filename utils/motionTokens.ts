/**
 * ─── LUXURY UI PHYSICS TOKENS ───────────────────────────────────────────────
 *
 * Single source of truth for all motion in ANOOUR.
 * Every animation, transition, hover, and spring references this file.
 * Consistency = realism. Realism = premium perception.
 */

const isBrowser = typeof window !== "undefined";
const isMobile = isBrowser ? window.innerWidth < 768 : false;

// ── 1. Universal easing curve ────────────────────────────────────────────────
export const physics = {
    /** Primary luxury ease — use on 95% of transitions */
    ease: [0.22, 1, 0.36, 1] as const,
    /** Expo out — for reveals that need decisiveness */
    easeOutExpo: [0.19, 1, 0.22, 1] as const,
    /** Smooth, gentle — for color/opacity shifts */
    easeSmooth: [0.25, 0.1, 0.25, 1] as const,

    // ── Durations ────────────────────────────────────────────────────────────
    /** Hover/micro-interactions — weighted, not instant */
    hoverDuration: isMobile ? 0.3 : 0.45,
    /** Section reveals, card entrances */
    revealDuration: isMobile ? 0.45 : 0.7,
    /** Hero entrances — cinematic */
    heroDuration: isMobile ? 0.9 : 1.2,
    /** Color/filter transitions — slow, luxurious */
    themeDuration: 0.6,

    // ── 4. Soft stop spring — simulates friction, not bounce ─────────────────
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
    staggerChildren: isMobile ? 0.05 : 0.08,
    /** Delay between parent appearing and children starting */
    delayChildren: isMobile ? 0.08 : 0.1,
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
 */
export function getMotionDuration(
    theme: "light" | "dark" | undefined,
    key: MotionKey = "default"
): number {
    const t = theme ?? "light";
    const duration = motionDurations[key][t];
    return isMobile ? duration * 0.75 : duration; // Snappier on mobile
}

// ── 10. Micro-randomness ────────────────────────────────────────────────────
export function humanDelay(base: number = 0): number {
    return isMobile ? base : base + (Math.random() * 0.03 - 0.015);
}

// Keep eases export for backward compatibility
export const eases = {
    outExpo: physics.easeOutExpo,
    outSmooth: physics.easeSmooth,
    spring: physics.ease,
};
