"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

type ButtonVariant =
    | "primary"
    | "secondary"
    | "ghost"
    | "danger";

type ButtonSize =
    | "sm"
    | "md"
    | "lg"
    | "icon";

interface PremiumButtonProps
    extends HTMLMotionProps<"button"> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary: `
        bg-cyan-500/15
        text-cyan-300
        border
        border-cyan-400/25

        hover:bg-cyan-500/25
        hover:border-cyan-300/50
    `,

    secondary: `
        bg-white/6
        text-white
        border
        border-white/10

        hover:bg-white/10
    `,

    ghost: `
        bg-transparent
        text-zinc-300

        hover:bg-white/6
    `,

    danger: `
        bg-red-500/15
        text-red-300
        border
        border-red-500/20

        hover:bg-red-500/25
    `,
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: "h-9 px-3 text-sm rounded-xl",

    md: "h-11 px-5 rounded-2xl",

    lg: "h-12 px-6 rounded-2xl",

    icon: "h-11 w-11 rounded-2xl",
};

const PremiumButton = forwardRef<
    HTMLButtonElement,
    PremiumButtonProps
>(
    (
        {
            children,
            variant = "secondary",
            size = "md",
            className,
            disabled,
            ...props
        },
        ref
    ) => {
        return (
            <motion.button
                ref={ref}
                whileHover={
                    disabled
                        ? undefined
                        : {
                            scale: 1.03,
                        }
                }
                whileTap={
                    disabled
                        ? undefined
                        : {
                            scale: 0.97,
                        }
                }
                transition={{
                    duration: 0.18,
                }}
                className={cn(
                    `
                    inline-flex
                    items-center
                    justify-center
                    gap-2

                    font-medium

                    transition-all
                    duration-300

                    backdrop-blur-xl

                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    `,

                    variantStyles[variant],

                    sizeStyles[size],

                    className
                )}
                disabled={disabled}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);

PremiumButton.displayName = "PremiumButton";

export default PremiumButton;