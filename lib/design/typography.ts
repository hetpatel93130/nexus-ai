// lib/design/typography.ts

/**
 * ==========================================================
 * NEXUS AI — Aurora Design System
 * Typography Tokens
 * ==========================================================
 *
 * Centralized typography scale for the application.
 * Components should reference these tokens instead of
 * hardcoding font sizes or weights.
 */

export const typography = {
    /**
     * Font family
     */
    font: {
        sans: [
            "Inter",
            "ui-sans-serif",
            "system-ui",
            "-apple-system",
            "BlinkMacSystemFont",
            '"Segoe UI"',
            "sans-serif",
        ].join(", "),
    },

    /**
     * Font sizes
     */
    size: {
        xs: "0.75rem",     // 12px
        sm: "0.875rem",    // 14px
        base: "1rem",      // 16px
        lg: "1.125rem",    // 18px
        xl: "1.25rem",     // 20px
        "2xl": "1.5rem",   // 24px
        "3xl": "1.875rem", // 30px
        "4xl": "2.25rem",  // 36px
        "5xl": "3rem",     // 48px
        "6xl": "3.75rem",  // 60px
    },

    /**
     * Font weights
     */
    weight: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
    },

    /**
     * Line heights
     */
    lineHeight: {
        tight: 1.1,
        snug: 1.25,
        normal: 1.5,
        relaxed: 1.7,
    },

    /**
     * Letter spacing
     */
    tracking: {
        tighter: "-0.04em",
        tight: "-0.02em",
        normal: "0",
        wide: "0.02em",
        wider: "0.05em",
    },

    /**
     * Semantic text styles
     */
    text: {
        hero: {
            fontSize: "3.75rem",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
        },

        h1: {
            fontSize: "3rem",
            fontWeight: 700,
            lineHeight: 1.1,
        },

        h2: {
            fontSize: "2.25rem",
            fontWeight: 700,
            lineHeight: 1.15,
        },

        h3: {
            fontSize: "1.5rem",
            fontWeight: 600,
            lineHeight: 1.25,
        },

        body: {
            fontSize: "1rem",
            fontWeight: 400,
            lineHeight: 1.6,
        },

        caption: {
            fontSize: "0.875rem",
            fontWeight: 500,
            lineHeight: 1.4,
        },
    },
} as const;

export type AuroraTypography = typeof typography;

export default typography;