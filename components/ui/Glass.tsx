"use client";

import { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

interface GlassProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    blur?: "sm" | "md" | "lg";
}

const blur = {
    sm: "backdrop-blur-md",
    md: "backdrop-blur-xl",
    lg: "backdrop-blur-3xl",
};

export default function Glass({
    children,
    blur: blurSize = "md",
    className,
    ...props
}: GlassProps) {
    return (
        <div
            {...props}
            className={cn(
                "rounded-3xl border border-white/10 bg-white/[0.05]",
                blur[blurSize],
                className
            )}
        >
            {children}
        </div>
    );
}