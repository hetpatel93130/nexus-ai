// lib/design/gradients.ts

import { colors } from "./colors";

/**
 * ==========================================================
 * NEXUS AI — Aurora Design System
 * Gradient Tokens
 * ==========================================================
 *
 * All gradients used throughout the application should come
 * from this file.
 *
 * Components must not hardcode gradient strings.
 */

export const gradients = {
    /**
     * Brand
     */
    brand: {
        primary: `linear-gradient(135deg, ${colors.brand.primary} 0%, ${colors.brand.secondary} 100%)`,

        aurora: `linear-gradient(
            135deg,
            ${colors.brand.primary} 0%,
            ${colors.brand.secondary} 45%,
            ${colors.brand.accent} 100%
        )`,

        subtle: `linear-gradient(
            180deg,
            rgba(255,255,255,0.04),
            rgba(255,255,255,0.02)
        )`,
    },

    /**
     * Workspace
     */
    workspace: {
        background: `
            radial-gradient(circle at top, rgba(124,92,255,0.15), transparent 45%),
            radial-gradient(circle at bottom right, rgba(34,211,238,0.10), transparent 40%),
            ${colors.background.workspace}
        `,

        hero: `
            radial-gradient(circle at center, rgba(124,92,255,0.22), transparent 55%)
        `,

        ambient: `
            radial-gradient(circle at top left, rgba(59,130,246,0.10), transparent 45%),
            radial-gradient(circle at bottom right, rgba(34,211,238,0.08), transparent 40%)
        `,
    },

    /**
     * Cards
     */
    card: {
        glass: `
            linear-gradient(
                180deg,
                rgba(255,255,255,0.08),
                rgba(255,255,255,0.03)
            )
        `,

        hover: `
            linear-gradient(
                180deg,
                rgba(255,255,255,0.10),
                rgba(255,255,255,0.05)
            )
        `,
    },

    /**
     * Buttons
     */
    button: {
        primary: `
            linear-gradient(
                135deg,
                ${colors.brand.primary},
                ${colors.brand.secondary}
            )
        `,

        hover: `
            linear-gradient(
                135deg,
                ${colors.brand.secondary},
                ${colors.brand.accent}
            )
        `,
    },

    /**
     * Hero Orb
     */
    orb: {
        glow: `
            radial-gradient(
                circle,
                rgba(124,92,255,0.45) 0%,
                rgba(59,130,246,0.25) 45%,
                transparent 75%
            )
        `,
    },

    /**
     * Borders
     */
    border: {
        glow: `
            linear-gradient(
                135deg,
                rgba(124,92,255,0.45),
                rgba(34,211,238,0.35)
            )
        `,
    },
} as const;

export type AuroraGradients = typeof gradients;

export default gradients;