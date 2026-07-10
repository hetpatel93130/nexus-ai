"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import {
    Check,
    Copy,
    Pencil,
    RefreshCcw,
    Share2,
    ThumbsDown,
    ThumbsUp,
    Volume2,
} from "lucide-react";

import { cn } from "@/lib/cn";

export interface PremiumMessageActionsProps {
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

function PremiumMessageActions({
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
}: PremiumMessageActionsProps) {
    return (
        <motion.div
            initial={false}
            animate={{
                opacity: visible ? 1 : 0,
                y: visible ? 0 : 4,
                pointerEvents: visible
                    ? "auto"
                    : "none",
            }}
            transition={{
                duration: 0.18,
            }}
            className={cn(
                "flex items-center gap-1 rounded-xl",
                "border border-white/5",
                "bg-black/25",
                "px-1.5 py-1",
                "backdrop-blur-2xl",
                className
            )}
        >
            <Action
                title="Copy"
                onClick={onCopy}
            >
                {copied ? (
                    <Check size={14} />
                ) : (
                    <Copy size={14} />
                )}
            </Action>

            {!assistant && (
                <Action
                    title="Edit"
                    onClick={onEdit}
                >
                    <Pencil size={14} />
                </Action>
            )}

            {assistant && (
                <>
                    <Action
                        title="Regenerate"
                        onClick={
                            onRegenerate
                        }
                    >
                        <RefreshCcw
                            size={14}
                        />
                    </Action>

                    <Action
                        title="Read aloud"
                        onClick={onSpeak}
                    >
                        <Volume2
                            size={14}
                        />
                    </Action>

                    <Action
                        title="Good response"
                        onClick={onLike}
                    >
                        <ThumbsUp
                            size={14}
                        />
                    </Action>

                    <Action
                        title="Bad response"
                        onClick={
                            onDislike
                        }
                    >
                        <ThumbsDown
                            size={14}
                        />
                    </Action>
                </>
            )}

            <Action
                title="Share"
                onClick={onShare}
            >
                <Share2 size={14} />
            </Action>
        </motion.div>
    );
}

interface ActionProps {
    children: React.ReactNode;

    title: string;

    onClick?: () => void;
}

const Action = memo(
    function Action({
        children,
        title,
        onClick,
    }: ActionProps) {
        return (
            <motion.button
                type="button"
                whileHover={{
                    scale: 1.08,
                }}
                whileTap={{
                    scale: 0.94,
                }}
                title={title}
                onClick={onClick}
                className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    "text-white/45",
                    "transition-colors",
                    "hover:bg-white/[0.06]",
                    "hover:text-white"
                )}
            >
                {children}
            </motion.button>
        );
    }
);

export default memo(
    PremiumMessageActions
);