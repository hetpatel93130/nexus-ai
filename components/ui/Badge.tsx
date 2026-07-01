"use client";

import { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface BadgeProps {
    children: ReactNode;
    className?: string;
}

export default function Badge({
    children,
    className,
}: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300",
                className
            )}
        >
            {children}
        </span>
    );
}