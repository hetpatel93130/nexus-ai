"use client";

import {
    AnimatePresence,
    motion,
} from "framer-motion";
import {
    useEffect,
    useMemo,
    useState,
} from "react";

const rotatingPlaceholders = [
    "Research anything...",
    "Build an application...",
    "Explain a complex topic...",
    "Generate stunning UI...",
    "Debug my code...",
    "Analyze documents...",
    "Think step by step...",
    "Upload files or images...",
];

interface AnimatedPlaceholderProps {
    active: boolean;
    text?: string;
}

export default function AnimatedPlaceholder({
    active,
    text,
}: AnimatedPlaceholderProps) {
    const [index, setIndex] =
        useState(0);

    useEffect(() => {
        if (!active || text) return;

        const interval =
            window.setInterval(() => {
                setIndex(
                    (prev) =>
                        (prev + 1) %
                        rotatingPlaceholders.length
                );
            }, 5000);

        return () =>
            window.clearInterval(interval);
    }, [active, text]);

    const placeholder =
        useMemo(() => {
            if (text) {
                return text;
            }

            return rotatingPlaceholders[index];
        }, [index, text]);

    return (
        <AnimatePresence mode="wait">
            <motion.span
                key={placeholder}
                initial={{
                    opacity: 0,
                    y: 8,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                exit={{
                    opacity: 0,
                    y: -8,
                }}
                transition={{
                    duration: 0.28,
                    ease: "easeOut",
                }}
                className="
                    pointer-events-none

                    absolute

                    left-0
                    -top-px

                    text-xl
                    font-normal
                    leading-normal

                    text-zinc-500

                    transition-colors
                    duration-300

                    md:top-1
                    md:text-2xl
                "
            >
                {placeholder}
            </motion.span>
        </AnimatePresence>
    );
}