"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronLeft,
    MessageSquarePlus,
    Search,
} from "lucide-react";

import NexusLogo from "@/components/icons/NexusLogo";

interface SidebarHeaderProps {
    collapsed: boolean;
    onToggle: () => void;
    onNewChat: () => void;
    onOpenSearch?: () => void;
}

export default function SidebarHeader({
    collapsed,
    onToggle,
    onNewChat,
    onOpenSearch,
}: SidebarHeaderProps) {
    return (
        <div
            className={`
                relative
                border-b
                border-white/10
                ${collapsed ? "px-3 py-4" : "px-4 py-5"}
            `}
        >
            <AnimatePresence mode="wait">
                {collapsed ? (
                    <motion.div
                        key="collapsed"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{
                            duration: 0.2,
                        }}
                        className="flex flex-col items-center gap-3"
                    >
                        <button
                            type="button"

                            aria-label="Nexus AI"
                            className="
                                group
                                flex
                                h-12
                                w-12
                                items-center
                                justify-center
                                rounded-2xl
                                border
                                border-white/10
                                bg-white/[0.04]
                                backdrop-blur-xl
                                transition-all
                                duration-300
                                hover:border-cyan-400/30
                                hover:bg-cyan-400/8
                                hover:shadow-[0_0_28px_rgba(34,211,238,0.18)]
                            "
                        >
                            <NexusLogo
                                variant="mark"
                                size="sm"
                                glow
                            />
                        </button>

                        <button
                            type="button"
                            onClick={onNewChat}
                            aria-label="New Chat"
                            className="
                                group
                                flex
                                h-12
                                w-12
                                items-center
                                justify-center
                                rounded-2xl
                                border
                                border-cyan-500/20
                                bg-cyan-500/10
                                text-cyan-300
                                backdrop-blur-xl
                                transition-all
                                duration-300
                                hover:border-cyan-400/40
                                hover:bg-cyan-500/15
                                hover:shadow-[0_0_28px_rgba(34,211,238,0.18)]
                                active:scale-[0.97]
                            "
                        >
                            <MessageSquarePlus size={18} />
                        </button>

                        <button
                            type="button"
                            aria-label="Search"
                            onClick={onOpenSearch}
                            className="
                                group
                                flex
                                h-12
                                w-12
                                items-center
                                justify-center
                                rounded-2xl
                                border
                                border-white/10
                                bg-white/[0.04]
                                text-neutral-400
                                backdrop-blur-xl
                                transition-all
                                duration-300
                                hover:border-white/20
                                hover:bg-white/[0.07]
                                hover:text-white
                            "
                        >
                            <Search size={18} />
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="expanded"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: 0.2,
                        }}
                    >
                        {/* Top */}

                        <div className="flex items-start justify-between">
                            <motion.div
                                layout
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

                            <button
                                type="button"
                                onClick={onToggle}
                                className="
                                    rounded-xl
                                    p-2
                                    text-neutral-400
                                    transition-all
                                    duration-300
                                    hover:bg-white/5
                                    hover:text-white
                                "
                            >
                                <ChevronLeft size={18} />
                            </button>
                        </div>

                        {/* New Chat */}

                        <button
                            type="button"
                            onClick={onNewChat}
                            className="
                                mt-6
                                flex
                                w-full
                                items-center
                                gap-3
                                rounded-2xl
                                border
                                border-cyan-500/20
                                bg-cyan-500/10
                                px-4
                                py-3
                                transition-all
                                duration-300
                                hover:border-cyan-400/40
                                hover:bg-cyan-500/15
                            "
                        >
                            <MessageSquarePlus
                                className="text-cyan-300"
                                size={18}
                            />

                            <span className="font-medium text-white">
                                New Chat
                            </span>
                        </button>

                        {/* Search */}

                        <button
                            type="button"
                            onClick={onOpenSearch}
                            className="
                                mt-3
                                flex
                                w-full
                                items-center
                                gap-3
                                rounded-xl
                                border
                                border-white/5
                                bg-white/[0.03]
                                px-4
                                py-3
                                transition-all
                                duration-300
                                hover:bg-white/[0.06]
                            "
                        >
                            <Search
                                size={18}
                                className="text-neutral-400"
                            />

                            <span className="flex-1 text-left text-sm text-neutral-300">
                                Search
                            </span>

                            <span className="rounded-md border border-white/10 px-2 py-0.5 text-[10px] text-neutral-500">
                                ⌘K
                            </span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}