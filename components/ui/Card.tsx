"use client";

import { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "default" | "glass" | "outline";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    variant?: Variant;
    hover?: boolean;
    padding?: "none" | "sm" | "md" | "lg";
}

const variants = {
    default:
        "rounded-3xl border border-white/10 bg-[#0B1020]/80 backdrop-blur-xl",

    glass:
        "rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl",

    outline:
        "rounded-3xl border border-white/10 bg-transparent",
};

const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
};

export default function Card({
    children,
    variant = "glass",
    hover = false,
    padding = "lg",
    className,
    ...props
}: CardProps) {
    return (
        <div
            {...props}
            className={cn(
                variants[variant],
                paddings[padding],
                hover &&
                "transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/25",
                className
            )}
        >
            {children}
        </div>
    );
}