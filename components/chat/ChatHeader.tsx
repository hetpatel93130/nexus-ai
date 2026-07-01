"use client";

import {
    ChevronDown,
    Menu,
    MessageSquarePlus,
    Sparkles,
    User,
} from "lucide-react";

interface ChatHeaderProps {
    onToggleSidebar: () => void;
}

export default function ChatHeader({
    onToggleSidebar,
}: ChatHeaderProps) {
    return (
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl">
            <div className="flex h-16 items-center justify-between px-6">
                {/* Left */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={onToggleSidebar}
                        className="rounded-lg p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
                    >
                        <Menu size={22} />
                    </button>

                    <button className="flex items-center gap-2 rounded-xl px-3 py-2 transition hover:bg-white/5">
                        <Sparkles className="text-cyan-400" size={18} />

                        <span className="font-semibold text-white">
                            Nexus 2.0
                        </span>

                        <ChevronDown
                            size={16}
                            className="text-gray-400"
                        />
                    </button>
                </div>

                {/* Right */}
                <div className="flex items-center gap-3">
                    <button
                        className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-cyan-500
              px-4
              py-2
              text-sm
              font-medium
              text-white
              transition
              hover:bg-cyan-400
            "
                    >
                        <MessageSquarePlus size={18} />
                        New Chat
                    </button>

                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 transition hover:bg-zinc-700">
                        <User size={18} className="text-white" />
                    </button>
                </div>
            </div>
        </header>
    );
}