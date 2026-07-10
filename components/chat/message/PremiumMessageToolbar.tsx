"use client";

import { memo } from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/cn";

import PremiumMessageActions from "./PremiumMessageActions";

export interface PremiumMessageToolbarProps {
    visible?: boolean;

    copied?: boolean;

    assistant?: boolean;

    className?: string;

    onCopy?: () => void;

    onEdit?: () => void;

    onRegenerate?: () => void;

    onSpeak?: () => void;

    onLike?: () => void;

    onDislike?: () => void;

    onShare?: () => void;
}

function PremiumMessageToolbar({
    visible = false,
    copied = false,
    assistant = true,
    className,
    onCopy,
    onEdit,
    onRegenerate,
    onSpeak,
    onLike,
    onDislike,
    onShare,
}: PremiumMessageToolbarProps) {
    return (
        <motion.div
            initial={false}
            animate={{
                opacity: visible ? 1 : 0,
                y: visible ? 0 : 6,
            }}
            transition={{
                duration: 0.18,
            }}
            className={cn(
                "pointer-events-none",
                "absolute",
                assistant
                    ? "-bottom-11 left-3"
                    : "-bottom-11 right-3",
                "z-30",
                className
            )}
        >
            <div className="pointer-events-auto">
                <PremiumMessageActions
                    visible={visible}
                    copied={copied}
                    assistant={assistant}
                    onCopy={onCopy}
                    onEdit={onEdit}
                    onRegenerate={onRegenerate}
                    onSpeak={onSpeak}
                    onLike={onLike}
                    onDislike={onDislike}
                    onShare={onShare}
                />
            </div>
        </motion.div>
    );
}

export default memo(
    PremiumMessageToolbar
);