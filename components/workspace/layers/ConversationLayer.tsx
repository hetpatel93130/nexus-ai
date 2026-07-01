"use client";

import { memo, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ConversationLayerProps {
    visible: boolean;
    children: ReactNode;
}

function ConversationLayer({
    visible,
    children,
}: ConversationLayerProps) {
    return (
        <AnimatePresence initial={false}>
            {visible && (
                <motion.section
                    key="conversation"
                    layout
                    initial={{
                        opacity: 0,
                        y: 24,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        y: 12,
                    }}
                    transition={{
                        duration: 0.4,
                    }}
                    className="w-full"
                >
                    {children}
                </motion.section>
            )}
        </AnimatePresence>
    );
}

export default memo(ConversationLayer);