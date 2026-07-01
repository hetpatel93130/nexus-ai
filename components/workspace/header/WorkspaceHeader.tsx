"use client";

import { memo, ReactNode } from "react";
import { motion } from "framer-motion";

interface WorkspaceHeaderProps {
    title: string;
    subtitle?: string;
    identity?: ReactNode;
}

function WorkspaceHeader({
    title,
    subtitle,
    identity,
}: WorkspaceHeaderProps) {
    return (
        <motion.header
            layout
            className="flex w-full max-w-5xl flex-col items-center text-center"
            transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {identity && (
                <motion.div
                    layout
                    className="mb-6"
                >
                    {identity}
                </motion.div>
            )}

            <motion.h1
                layout
                className="text-5xl font-semibold tracking-tight text-white md:text-6xl"
            >
                {title}
            </motion.h1>

            {subtitle && (
                <motion.p
                    layout
                    className="mt-5 max-w-2xl text-base leading-7 text-white/60 md:text-lg"
                >
                    {subtitle}
                </motion.p>
            )}
        </motion.header>
    );
}

export default memo(WorkspaceHeader);