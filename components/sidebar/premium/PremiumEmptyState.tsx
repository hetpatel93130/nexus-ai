"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { MessageSquarePlus } from "lucide-react";

import { cn } from "@/lib/cn";

export interface PremiumEmptyStateProps {
    title?: string;
    description?: string;
    className?: string;
    onCreateConversation?: () => void;
}

function PremiumEmptyState({
    title = "No conversations yet",
    description = "Start a new conversation to begin building your workspace.",
    className,
    onCreateConversation,
}: PremiumEmptyStateProps) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 12,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.35,
            }}
            className={cn(
                "flex flex-col items-center justify-center",
                "rounded-3xl",
                "border border-white/[0.05]",
                "bg-white/[0.025]",
                "px-6 py-12",
                "backdrop-blur-3xl",
                className
            )}
        >
            <motion.button
                type="button"
                whileHover={{
                    scale: 1.04,
                }}
                whileTap={{
                    scale: 0.96,
                }}
                onClick={onCreateConversation}
                className={cn(
                    "mb-5 flex h-14 w-14 items-center justify-center",
                    "rounded-2xl",
                    "border border-white/[0.06]",
                    "bg-white/[0.04]",
                    "transition-colors",
                    "hover:bg-white/[0.06]"
                )}
            >
                <MessageSquarePlus
                    size={22}
                    className="text-white/70"
                />
            </motion.button>

            <h3
                className={cn(
                    "text-center",
                    "text-[15px]",
                    "font-semibold",
                    "tracking-[-0.02em]",
                    "text-white"
                )}
            >
                {title}
            </h3>

            <p
                className={cn(
                    "mt-2 max-w-[220px]",
                    "text-center",
                    "text-[13px]",
                    "leading-6",
                    "text-white/45"
                )}
            >
                {description}
            </p>
        </motion.div>
    );
}

export default memo(PremiumEmptyState);