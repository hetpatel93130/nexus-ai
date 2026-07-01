// lib/design/colors.ts

/**
 * ==========================================================
 * NEXUS AI — Aurora Design System
 * Color Tokens
 * ==========================================================
 *
 * This file is the single source of truth for every color
 * used throughout Nexus AI.
 *
 * Components must NEVER hardcode colors.
 *
 * Usage:
 *
 * import { colors } from "@/lib/design";
 *
 * className="text-white"
 * ❌ Avoid hardcoded values.
 *
 * style={{
 *   color: colors.text.primary
 * }}
 *
 * ==========================================================
 */

export const colors = {
    /**
     * ------------------------------------------------------
     * Brand
     * ------------------------------------------------------
     */

    brand: {
        primary: "#7C5CFF",
        secondary: "#5B8CFF",
        accent: "#39D0FF",

        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
    },

    /**
     * ------------------------------------------------------
     * Backgrounds
     * ------------------------------------------------------
     */

    background: {
        page: "#05070D",

        workspace: "#070B12",

        elevated: "#0D121B",

        floating: "#111827",

        card: "#121926",

        overlay: "rgba(5, 7, 13, 0.65)",
    },

    /**
     * ------------------------------------------------------
     * Surface Layers
     * ------------------------------------------------------
     */

    surface: {
        primary: "rgba(255,255,255,0.06)",

        secondary: "rgba(255,255,255,0.04)",

        tertiary: "rgba(255,255,255,0.02)",

        hover: "rgba(255,255,255,0.08)",

        active: "rgba(255,255,255,0.10)",
    },

    /**
     * ------------------------------------------------------
     * Borders
     * ------------------------------------------------------
     */

    border: {
        subtle: "rgba(255,255,255,0.06)",

        default: "rgba(255,255,255,0.10)",

        strong: "rgba(255,255,255,0.18)",

        focus: "#7C5CFF",
    },

    /**
     * ------------------------------------------------------
     * Typography
     * ------------------------------------------------------
     */

    text: {
        primary: "#F8FAFC",

        secondary: "#CBD5E1",

        tertiary: "#94A3B8",

        muted: "#64748B",

        inverse: "#020617",

        brand: "#A78BFA",
    },

    /**
     * ------------------------------------------------------
     * Glass Effects
     * ------------------------------------------------------
     */

    glass: {
        background: "rgba(255,255,255,0.06)",

        backgroundStrong: "rgba(255,255,255,0.08)",

        stroke: "rgba(255,255,255,0.12)",

        highlight: "rgba(255,255,255,0.18)",

        shadow: "rgba(0,0,0,0.35)",
    },

    /**
     * ------------------------------------------------------
     * Chat Roles
     * ------------------------------------------------------
     */

    chat: {
        user: {
            bubble: "#1D4ED8",
            text: "#FFFFFF",
        },

        assistant: {
            bubble: "rgba(255,255,255,0.06)",
            text: "#F8FAFC",
        },

        system: {
            bubble: "rgba(124,92,255,0.12)",
            text: "#C4B5FD",
        },
    },

    /**
     * ------------------------------------------------------
     * Inputs
     * ------------------------------------------------------
     */

    input: {
        background: "rgba(255,255,255,0.05)",

        border: "rgba(255,255,255,0.08)",

        borderFocus: "#7C5CFF",

        placeholder: "#64748B",
    },

    /**
     * ------------------------------------------------------
     * Buttons
     * ------------------------------------------------------
     */

    button: {
        primary: "#7C5CFF",

        primaryHover: "#8B6BFF",

        secondary: "rgba(255,255,255,0.06)",

        secondaryHover: "rgba(255,255,255,0.10)",

        ghostHover: "rgba(255,255,255,0.08)",

        disabled: "rgba(255,255,255,0.04)",
    },

    /**
     * ------------------------------------------------------
     * Sidebar
     * ------------------------------------------------------
     */

    sidebar: {
        background: "#060A10",

        item: "transparent",

        itemHover: "rgba(255,255,255,0.05)",

        itemActive: "rgba(124,92,255,0.14)",

        divider: "rgba(255,255,255,0.06)",
    },

    /**
     * ------------------------------------------------------
     * Workspace
     * ------------------------------------------------------
     */

    workspace: {
        heroGlow: "#7C5CFF",

        ambientBlue: "#3B82F6",

        ambientCyan: "#22D3EE",

        grid: "rgba(255,255,255,0.025)",
    },

    /**
     * ------------------------------------------------------
     * Scrollbars
     * ------------------------------------------------------
     */

    scrollbar: {
        thumb: "rgba(255,255,255,0.14)",

        thumbHover: "rgba(255,255,255,0.22)",

        track: "transparent",
    },
} as const;

export type AuroraColors = typeof colors;

export default colors;