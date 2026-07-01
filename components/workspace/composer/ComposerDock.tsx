"use client";

import { memo, ReactNode } from "react";
import { motion } from "framer-motion";

interface ComposerDockProps {
    children: ReactNode;
}

function ComposerDock({ children }: ComposerDockProps) {
    return (
        <motion.div
            layout
            className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-6 pb-8"
            transition={{
                layout: {
                    duration: 0.45,
                },
            }}
        >
            <div className="w-full max-w-4xl">
                {children}
            </div>
        </motion.div>
    );
}

export default memo(ComposerDock);