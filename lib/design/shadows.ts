// lib/design/shadows.ts

import { colors } from "./colors";

/**
 * ==========================================================
 * NEXUS AI — Aurora Design System
 * Shadow Tokens
 * ==========================================================
 *
 * Every elevation, glow, and focus shadow should originate
 * from this file.
 */

export const shadows = {
    /**
     * Standard elevation
     */
    elevation: {
        xs: "0 1px 2px rgba(0,0,0,0.12)",

        sm: "0 4px 12px rgba(0,0,0,0.18)",

        md: "0 10px 30px rgba(0,0,0,0.25)",

        lg: "0 20px 48px rgba(0,0,0,0.32)",

        xl: "0 32px 72px rgba(0,0,0,0.42)",
    },

    /**
     * Glass surfaces
     */
    glass: {
        subtle: "0 8px 24px rgba(0,0,0,0.16)",

        default: "0 16px 40px rgba(0,0,0,0.24)",

        floating: "0 24px 60px rgba(0,0,0,0.30)",
    },

    /**
     * Aurora glows
     */
    glow: {
        primary: `0 0 40px ${colors.brand.primary}55`,

        secondary: `0 0 40px ${colors.brand.secondary}55`,

        accent: `0 0 40px ${colors.brand.accent}55`,

        hero: `
      0 0 80px rgba(124,92,255,0.28),
      0 0 140px rgba(59,130,246,0.18)
    `,
    },

    /**
     * Interactive states
     */
    focus: {
        ring: `0 0 0 3px ${colors.brand.primary}33`,

        glow: `0 0 0 4px ${colors.brand.primary}22`,
    },

    /**
     * Cards
     */
    card: {
        default: `
      0 8px 32px rgba(0,0,0,0.20)
    `,

        hover: `
      0 18px 44px rgba(0,0,0,0.28)
    `,
    },

    /**
     * Composer
     */
    composer: {
        idle: `
      0 10px 40px rgba(0,0,0,0.22)
    `,

        active: `
      0 0 0 1px rgba(124,92,255,0.28),
      0 18px 60px rgba(0,0,0,0.30),
      0 0 50px rgba(124,92,255,0.20)
    `,
    },

    /**
     * Sidebar
     */
    sidebar: {
        default: `
      8px 0 40px rgba(0,0,0,0.24)
    `,
    },
} as const;

export type AuroraShadows = typeof shadows;

export default shadows;