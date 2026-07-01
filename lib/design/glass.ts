// lib/design/glass.ts

import { colors } from "./colors";

/**
 * ==========================================================
 * NEXUS AI — Aurora Design System
 * Glass Tokens
 * ==========================================================
 *
 * Every glass surface in Nexus AI should come from here.
 * No component should hardcode backdrop blur, opacity,
 * borders, or glass backgrounds.
 */

export const glass = {
    /**
     * Blur presets
     */
    blur: {
        xs: "blur(4px)",
        sm: "blur(8px)",
        md: "blur(12px)",
        lg: "blur(18px)",
        xl: "blur(24px)",
        "2xl": "blur(32px)",
    },

    /**
     * Background presets
     */
    background: {
        subtle: "rgba(255,255,255,0.03)",
        soft: "rgba(255,255,255,0.05)",
        medium: "rgba(255,255,255,0.07)",
        strong: "rgba(255,255,255,0.10)",
    },

    /**
     * Border presets
     */
    border: {
        subtle: "1px solid rgba(255,255,255,0.06)",
        default: `1px solid ${colors.glass.stroke}`,
        strong: `1px solid ${colors.glass.highlight}`,
        glow: `1px solid ${colors.brand.primary}`,
    },

    /**
     * Common opacity levels
     */
    opacity: {
        low: 0.65,
        medium: 0.8,
        high: 0.92,
        solid: 1,
    },

    /**
     * Reusable glass surfaces
     */
    surface: {
        hero: {
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(28px)",
            border: `1px solid ${colors.glass.highlight}`,
        },

        composer: {
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(24px)",
            border: `1px solid ${colors.glass.stroke}`,
        },

        sidebar: {
            background: "rgba(10,14,22,0.78)",
            backdropFilter: "blur(22px)",
            border: `1px solid ${colors.border.subtle}`,
        },

        floating: {
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(30px)",
            border: `1px solid ${colors.glass.highlight}`,
        },

        card: {
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(18px)",
            border: `1px solid ${colors.border.default}`,
        },
    },
} as const;

export type AuroraGlass = typeof glass;

export default glass;