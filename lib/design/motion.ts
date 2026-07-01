// lib/design/motion.ts

/**
 * ==========================================================
 * NEXUS AI — Aurora Design System
 * Motion Tokens
 * ==========================================================
 *
 * Every animation in Nexus AI should use these motion tokens.
 * Components should avoid hardcoded durations, easings, and
 * spring values.
 */

export const motion = {
    /**
     * Duration (milliseconds)
     */
    duration: {
        instant: 100,
        fast: 180,
        normal: 280,
        slow: 420,
        slower: 650,
        cinematic: 900,
    },

    /**
     * Easing curves
     */
    easing: {
        standard: [0.4, 0.0, 0.2, 1] as const,
        enter: [0.16, 1, 0.3, 1] as const,
        exit: [0.7, 0, 0.84, 0] as const,
        smooth: [0.22, 1, 0.36, 1] as const,
    },

    /**
     * Spring presets (Framer Motion)
     */
    spring: {
        snappy: {
            type: "spring" as const,
            stiffness: 420,
            damping: 30,
            mass: 0.8,
        },

        default: {
            type: "spring" as const,
            stiffness: 320,
            damping: 28,
            mass: 1,
        },

        gentle: {
            type: "spring" as const,
            stiffness: 220,
            damping: 26,
            mass: 1.1,
        },

        floating: {
            type: "spring" as const,
            stiffness: 140,
            damping: 22,
            mass: 1.4,
        },
    },

    /**
     * Common transitions
     */
    transition: {
        fade: {
            duration: 0.25,
        },

        hover: {
            duration: 0.18,
        },

        layout: {
            duration: 0.35,
        },

        hero: {
            duration: 0.55,
        },
    },

    /**
     * Scale values
     */
    scale: {
        hover: 1.02,
        tap: 0.98,
        active: 1.01,
    },
} as const;

export type AuroraMotion = typeof motion;

export default motion;