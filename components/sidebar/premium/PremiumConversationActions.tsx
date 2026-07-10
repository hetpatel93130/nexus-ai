"use client";

import { memo } from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/cn";

import PremiumConversationMenuController from "./PremiumConversationMenuController";

export interface PremiumConversationActionsProps {
    visible?: boolean;
    editing?: boolean;
    className?: string;

    onRename?: () => void;
    onDelete?: () => void;
}

function PremiumConversationActions({
    visible = false,

    editing = false,
    className,

    onRename,

    onDelete,
}: PremiumConversationActionsProps) {
    return (
        <motion.div
            initial={false}
            animate={{
                opacity:
                    visible ||
                        editing
                        ? 1
                        : 0,
                x:
                    visible ||
                        editing
                        ? 0
                        : 6,
                pointerEvents:
                    visible ||
                        editing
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
            <PremiumConversationMenuController
                visible={visible}
                editing={editing}
                onRename={onRename}
                onDelete={onDelete}
            />
        </motion.div>
    );
}

export default memo(
    PremiumConversationActions
);