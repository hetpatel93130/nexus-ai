"use client";

import { motion } from "framer-motion";
import {
    Bot,
    ChevronLeft,
    ChevronRight,
    MessageSquarePlus,
} from "lucide-react";

interface SidebarHeaderProps {
    collapsed: boolean;
    onToggle: () => void;
    onNewChat: () => void;
}

export default function SidebarHeader({
    collapsed,
    onToggle,
    onNewChat,
}: SidebarHeaderProps) {
    return (
        <div className="border-b border-neutral-800 p-3">
            <div className="flex items-center justify-between">
                <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.03 }}
                    onClick={onToggle}
                    aria-label={
                        collapsed ? "Expand sidebar" : "Collapse sidebar"
                    }
                    className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        text-neutral-300
                        transition-colors
                        hover:bg-neutral-800
                        hover:text-white
                    "
                >
                    {collapsed ? (
                        <ChevronRight className="h-5 w-5" />
                    ) : (
                        <ChevronLeft className="h-5 w-5" />
                    )}
                </motion.button>

                {!collapsed && (
                    <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                    >
                        <Bot className="h-5 w-5 text-white" />
                        <span className="text-sm font-semibold text-white">
                            Nexus AI
                        </span>
                    </motion.div>
                )}
            </div>

            <motion.button
                layout
                type="button"
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: 1.01 }}
                onClick={onNewChat}
                className={`
                    mt-3
                    flex
                    w-full
                    items-center
                    rounded-xl
                    border
                    border-neutral-700
                    transition-all
                    hover:border-neutral-600
                    hover:bg-neutral-800
                    ${collapsed
                        ? "justify-center p-3"
                        : "gap-3 px-4 py-3"
                    }
                `}
            >
                <MessageSquarePlus className="h-5 w-5 text-white" />

                {!collapsed && (
                    <span className="text-sm font-medium text-white">
                        New chat
                    </span>
                )}
            </motion.button>
        </div>
    );
}