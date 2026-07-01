"use client";

import { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface HeadingProps {
    title: string;
    subtitle?: string;
    align?: "left" | "center";
    children?: ReactNode;
    className?: string;
}

export default function Heading({
    title,
    subtitle,
    align = "center",
    children,
    className,
}: HeadingProps) {
    return (
        <div
            className={cn(
                "mb-16",
                align === "center" && "text-center",
                className
            )}
        >
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
                {title}
            </h2>

            {subtitle && (
                <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
                    {subtitle}
                </p>
            )}

            {children}
        </div>
    );
}