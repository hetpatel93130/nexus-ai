// lib/design/radius.ts

/**
 * ==========================================================
 * NEXUS AI — Aurora Design System
 * Radius Tokens
 * ==========================================================
 *
 * Centralized border-radius values.
 * Components should use these tokens instead of hardcoded
 * rounded-* classes where practical.
 */

export const radius = {
    none: "0px",
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    "2xl": "24px",
    "3xl": "32px",
    full: "9999px",

    /**
     * Semantic radii
     */
    component: {
        button: "14px",
        input: "18px",
        card: "20px",
        composer: "24px",
        sidebar: "24px",
        modal: "28px",
        bubble: "22px",
    },
} as const;

export type AuroraRadius = typeof radius;

export default radius;