"use client";

import {
    memo,
    useRef,
    useState,
} from "react";

import { motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/cn";

import PremiumConversationMenu from "./PremiumConversationMenu";

export interface PremiumConversationMenuControllerProps {
    visible?: boolean;
    editing?: boolean;

    className?: string;

    onRename?: () => void;
    onDelete?: () => void;
}

function PremiumConversationMenuController({
    visible = false,
    editing = false,
    className,
    onRename,
    onDelete,
}: PremiumConversationMenuControllerProps) {
    const [open, setOpen] =
        useState(false);

    const buttonRef =
        useRef<HTMLButtonElement>(null);

    const show =
        visible || editing || open;

    return (
        <motion.div
            initial={false}
            animate={{
                opacity: show ? 1 : 0,
                x: show ? 0 : 6,
                pointerEvents: show
                    ? "auto"
                    : "none",
            }}
            transition={{
                duration: 0.18,
            }}
            className={cn(
                "flex items-center",
                className
            )}
        >
            <motion.button
                ref={buttonRef}
                type="button"
                whileHover={{
                    scale: 1.08,
                }}
                whileTap={{
                    scale: 0.94,
                }}
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setOpen((v) => !v);
                }}
                className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-lg",
                    "text-white/40",
                    "transition-all duration-200",
                    "hover:bg-white/[0.06]",
                    "hover:text-white/80"
                )}
            >
                <MoreHorizontal
                    size={15}
                />
            </motion.button>

            <PremiumConversationMenu
                anchorRef={buttonRef}
                open={open}
                onClose={() =>
                    setOpen(false)
                }
                onRename={() => {
                    setOpen(false);
                    onRename?.();
                }}
                onDelete={() => {
                    setOpen(false);
                    onDelete?.();
                }}
            />
        </motion.div>
    );
}

export default memo(
    PremiumConversationMenuController
);