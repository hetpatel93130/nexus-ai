"use client";

import { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface ContainerProps {
    children: ReactNode;
    className?: string;
    size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizes = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-[1600px]",
    full: "max-w-none",
};

export default function Container({
    children,
    className,
    size = "lg",
}: ContainerProps) {
    return (
        <div
            className={cn(
                "mx-auto w-full px-6 md:px-8",
                sizes[size],
                className
            )}
        >
            {children}
        </div>
    );
}