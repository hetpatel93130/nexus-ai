"use client";

import { motion } from "framer-motion";
import {
    ChevronLeft,
    MessageSquarePlus,
    Search,
} from "lucide-react";

import NexusLogo from "@/components/icons/NexusLogo";

interface MobileSidebarHeaderProps {
    onClose: () => void;
    onNewChat: () => void;
    onOpenSearch?: () => void;
}

export default function MobileSidebarHeader({
    onClose,
    onNewChat,
    onOpenSearch,
}: MobileSidebarHeaderProps) {
    return (
        <header
            className="
relative
shrink-0

border-b
border-white/10

px-5
pb-5
pt-5
"
        >
            {/* Glow */}

            <div
                className="
pointer-events-none
absolute
inset-0

bg-[radial-gradient(circle_at_top,rgba(34,211,238,.08),transparent_65%)]
"
            />

            {/* Top */}

            <div className="relative flex items-center justify-between">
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
                        <h2 className="text-[15px] font-semibold text-white">
                            Nexus AI
                        </h2>

                        <p className="mt-0.5 text-[12px] text-white/45">
                            Human Intelligence
                        </p>
                    </div>
                </motion.div>

                <motion.button
                    whileTap={{
                        scale: 0.94,
                    }}
                    type="button"
                    onClick={onClose}
                    className="
flex

h-12
w-12

items-center
justify-center

rounded-2xl

border
border-white/10

bg-white/[0.05]

text-white/65

backdrop-blur-xl

transition-all
duration-200

active:bg-white/10
"
                >
                    <ChevronLeft size={20} />
                </motion.button>
            </div>

            {/* Actions */}

            <div className="mt-6 flex flex-col gap-3">
                {/* New Chat */}

                <motion.button
                    whileTap={{
                        scale: 0.985,
                    }}
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onNewChat();
                    }}
                    className="
flex
w-full

items-center
justify-center
gap-3

rounded-[22px]

border
border-cyan-500/20

bg-cyan-500/10

px-5
py-4

text-white

shadow-[0_0_40px_rgba(34,211,238,.10)]

transition-all
duration-300

active:scale-[0.985]
"
                >
                    <MessageSquarePlus
                        size={19}
                        className="text-cyan-300"
                    />

                    <span className="text-[15px] font-semibold">
                        New Chat
                    </span>
                </motion.button>

                {/* Search */}

                <motion.button
                    whileTap={{
                        scale: 0.985,
                    }}
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onOpenSearch?.();
                    }}
                    className="
flex
w-full

items-center
gap-3

rounded-[20px]

border
border-white/10

bg-white/[0.035]

px-4
py-3.5

text-left

backdrop-blur-xl

transition-all
duration-300
"
                >
                    <Search
                        size={18}
                        className="text-white/45"
                    />

                    <span className="flex-1 text-[14px] text-white/65">
                        Search conversations
                    </span>
                </motion.button>
            </div>
        </header>
    );
}