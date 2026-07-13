"use client";

import {
    forwardRef,
    HTMLAttributes,
} from "react";

import { cn } from "@/lib/cn";
import { useIsMobile } from "@/hooks/useIsMobile";

type GlassVariant =
    | "hero"
    | "composer"
    | "card"
    | "floating"
    | "sidebar";

interface GlassPanelProps
    extends HTMLAttributes<HTMLDivElement> {
    variant?: GlassVariant;
    glow?: boolean;
    elevated?: boolean;
}

const DESKTOP_VARIANTS: Record<GlassVariant, string> = {
    hero: `
        rounded-[32px]
        border-white/[0.10]
        from-white/[0.08]
        to-white/[0.04]
        backdrop-blur-3xl
    `,

    composer: `
        rounded-[28px]
        border-white/[0.08]
        from-white/[0.07]
        to-white/[0.035]
        backdrop-blur-3xl
    `,

    card: `
        rounded-3xl
        border-white/[0.08]
        from-white/[0.05]
        to-white/[0.025]
        backdrop-blur-2xl
    `,

    floating: `
        rounded-3xl
        border-white/[0.10]
        from-white/[0.08]
        to-white/[0.04]
        backdrop-blur-[30px]
    `,

    sidebar: `
        rounded-none
        border-r
        border-white/[0.08]
        bg-[#080B12]/70
        backdrop-blur-3xl
    `,
};

const MOBILE_VARIANTS: Record<GlassVariant, string> = {
    hero: `
        rounded-[24px]
        border-white/[0.08]
        from-white/[0.05]
        to-white/[0.025]
        backdrop-blur-xl
    `,

    composer: `
        rounded-[22px]
        border-white/[0.07]
        from-white/[0.05]
        to-white/[0.02]
        backdrop-blur-xl
    `,

    card: `
        rounded-2xl
        border-white/[0.06]
        from-white/[0.04]
        to-white/[0.02]
        backdrop-blur-xl
    `,

    floating: `
        rounded-2xl
        border-white/[0.08]
        from-white/[0.05]
        to-white/[0.02]
        backdrop-blur-xl
    `,

    sidebar: `
        rounded-none
        border-r
        border-white/[0.05]
        bg-[#080B12]/82
        backdrop-blur-xl
    `,
};

const GlassPanel = forwardRef<
    HTMLDivElement,
    GlassPanelProps
>(
    (
        {
            children,
            variant = "card",
            glow = false,
            elevated = false,
            className,
            ...props
        },
        ref
    ) => {
        const isMobile =
            useIsMobile() ?? false;

        const variants = isMobile
            ? MOBILE_VARIANTS
            : DESKTOP_VARIANTS;

        return (
            <div
                ref={ref}
                className={cn(
                    `
                    relative
                    overflow-hidden
                    border
                    bg-gradient-to-b
                    transition-all
                    duration-300
                    `,

                    variants[variant],

                    elevated &&
                    (isMobile
                        ? `
                                shadow-[0_10px_30px_rgba(0,0,0,0.22)]
                              `
                        : `
                                shadow-[0_18px_60px_rgba(0,0,0,0.30)]
                              `),

                    glow &&
                    (isMobile
                        ? `
                                focus-within:border-cyan-400/25
                                focus-within:shadow-[0_0_20px_rgba(34,211,238,0.08)]
                              `
                        : `
                                hover:border-white/[0.12]
                                focus-within:border-cyan-400/40
                                focus-within:shadow-[0_0_0_1px_rgba(34,211,238,0.15),
                                0_0_45px_rgba(34,211,238,0.16),
                                0_24px_70px_rgba(0,0,0,0.38)]
                              `),

                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

GlassPanel.displayName = "GlassPanel";

export default GlassPanel;