"use client";

import { motion } from "framer-motion";
import {
    ChevronLeft,
    ChevronRight,
    MessageSquarePlus,
    Search,
} from "lucide-react";

import NexusLogo from "@/components/icons/NexusLogo";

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
        <div className="border-b border-white/10 px-4 py-5">

            {/* Top */}

            <div className="flex items-start justify-between">

                {!collapsed && (
                    <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-3"
                    >
                        <NexusLogo
                            variant="mark"
                            size="sm"
                            glow
                        />

                        <div>
                            <h2 className="text-sm font-semibold text-white">
                                Nexus AI
                            </h2>

                            <p className="mt-0.5 text-xs text-neutral-400">
                                Designed for Human Intelligence
                            </p>
                        </div>
                    </motion.div>
                )}

                {collapsed && (
                    <div className="flex w-full justify-center">
                        <NexusLogo
                            variant="mark"
                            size="sm"
                        />
                    </div>
                )}

                {!collapsed && (
                    <button
                        onClick={onToggle}
                        className="
                            rounded-xl
                            p-2
                            text-neutral-400
                            transition-all
                            hover:bg-white/5
                            hover:text-white
                        "
                    >
                        <ChevronLeft size={18} />
                    </button>
                )}

                {collapsed && (
                    <button
                        onClick={onToggle}
                        className="
                            absolute
                            right-2
                            top-2
                            rounded-lg
                            p-1.5
                            text-neutral-400
                            hover:bg-white/5
                        "
                    >
                        <ChevronRight size={16} />
                    </button>
                )}
            </div>

            {/* New Chat */}

            <button
                onClick={onNewChat}
                className={`
                    mt-6
                    flex
                    w-full
                    items-center
                    rounded-2xl
                    border
                    border-cyan-500/20
                    bg-cyan-500/10
                    transition-all
                    duration-200
                    hover:border-cyan-400/40
                    hover:bg-cyan-500/15
                    ${collapsed
                        ? "justify-center p-3"
                        : "gap-3 px-4 py-3"}
                `}
            >
                <MessageSquarePlus
                    className="text-cyan-300"
                    size={18}
                />

                {!collapsed && (
                    <span className="font-medium text-white">
                        New Chat
                    </span>
                )}
            </button>

            {/* Search */}

            <button
                className={`
                    mt-3
                    flex
                    w-full
                    items-center
                    rounded-xl
                    border
                    border-white/5
                    bg-white/[0.03]
                    transition-all
                    hover:bg-white/[0.06]
                    ${collapsed
                        ? "justify-center p-3"
                        : "gap-3 px-4 py-3"}
                `}
            >
                <Search
                    size={18}
                    className="text-neutral-400"
                />

                {!collapsed && (
                    <>
                        <span className="flex-1 text-left text-sm text-neutral-300">
                            Search
                        </span>

                        <span className="rounded-md border border-white/10 px-2 py-0.5 text-[10px] text-neutral-500">
                            ⌘K
                        </span>
                    </>
                )}
            </button>
        </div>
    );
}