"use client";

import { ReactNode } from "react";

import { cn } from "@/lib/cn";
import Container from "./Container";

interface SectionProps {
    children: ReactNode;
    id?: string;
    className?: string;
    containerClassName?: string;
    size?: "sm" | "md" | "lg" | "xl" | "full";
}

export default function Section({
    children,
    id,
    className,
    containerClassName,
    size = "lg",
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn(
                "relative py-28 md:py-36",
                className
            )}
        >
            <Container
                size={size}
                className={containerClassName}
            >
                {children}
            </Container>
        </section>
    );
}