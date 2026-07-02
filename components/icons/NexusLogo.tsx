"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { cn } from "@/lib/cn";

type Variant = "mark" | "full";

interface NexusLogoProps {
    variant?: Variant;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "hero";
    glow?: boolean;
    animated?: boolean;
    className?: string;
    priority?: boolean;
}

const sizes = {
    xs: 24,
    sm: 36,
    md: 48,
    lg: 96,
    xl: 120,
    hero: 150,
};

export default function NexusLogo({
    variant = "mark",
    size = "md",
    glow = false,
    animated = false,
    className,
    priority = false,
}: NexusLogoProps) {
    const dimension = sizes[size];

    return (
        <motion.div
            animate={
                animated
                    ? {
                        scale: [1, 1.015, 1],
                    }
                    : undefined
            }
            transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className={cn(
                "relative inline-flex items-center justify-center",
                className
            )}
        >
            {glow && (
                <div
                    className="absolute rounded-full bg-cyan-400/10 blur-[40px]"
                    style={{
                        width: dimension * 1.5,
                        height: dimension * 1.5,
                    }}
                />
            )}

            <Image
                src={
                    variant === "mark"
                        ? "/nexus-mark-light.png"
                        : "/nexus-logo.png"
                }
                alt="Nexus AI"
                width={dimension}
                height={dimension}
                priority={priority}
                draggable={false}
                className="relative z-10 select-none"
            />
        </motion.div>
    );
}