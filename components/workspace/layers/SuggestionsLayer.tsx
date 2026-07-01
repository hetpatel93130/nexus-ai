"use client";

import { memo, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface SuggestionsLayerProps {
    visible: boolean;
    children: ReactNode;
}

function SuggestionsLayer({
    visible,
    children,
}: SuggestionsLayerProps) {
    return (
        <AnimatePresence initial={false}>
            {visible && (
                <motion.section
                    key="suggestions"
                    layout
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        y: -16,
                    }}
                    transition={{
                        duration: 0.35,
                    }}
                    className="w-full"
                >
                    {children}
                </motion.section>
            )}
        </AnimatePresence>
    );
}

export default memo(SuggestionsLayer);