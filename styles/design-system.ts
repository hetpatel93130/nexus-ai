export const DESIGN_SYSTEM = {
    layout: {
        maxWidth: "max-w-7xl",
        sectionPadding: "px-6",
        sectionSpacing: "py-32",
    },

    radius: {
        sm: "rounded-xl",
        md: "rounded-2xl",
        lg: "rounded-3xl",
        xl: "rounded-[40px]",
        full: "rounded-full",
    },

    animation: {
        fast: 0.25,
        normal: 0.45,
        slow: 0.7,
    },

    colors: {
        background: "#050816",

        primary: "#22D3EE",

        secondary: "#3B82F6",

        accent: "#8B5CF6",
    },

    blur: {
        glass: "backdrop-blur-xl",
        heavy: "backdrop-blur-3xl",
    },

    border: {
        glass: "border border-white/10",
    },

    glow: {
        cyan:
            "shadow-[0_0_40px_rgba(34,211,238,0.18)]",

        soft:
            "shadow-[0_0_20px_rgba(255,255,255,0.06)]",
    },
} as const;