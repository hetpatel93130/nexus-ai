"use client";

import { motion } from "framer-motion";

interface GreetingProps {
    compact?: boolean;
}

export default function Greeting({
    compact = false,
}: GreetingProps) {
    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 17
                ? "Good Afternoon"
                : "Good Evening";

    return (
        <motion.h1
            layout
            initial={{
                opacity: 0,
                y: 14,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.45,
            }}
            style={{
                fontSize: compact ? "2rem" : undefined,
            }}
            className="
                mt-4
                sm:mt-5
                lg:mt-6

                text-center
                font-bold
                tracking-tight
                text-white

                text-3xl
                sm:text-4xl
                lg:text-[3.6rem]
            "
        >
            {greeting}
        </motion.h1>
    );
}