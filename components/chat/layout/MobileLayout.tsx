"use client";

import WorkspaceHome from "../workspace/WorkspaceHome";
import MessageList from "../messages/MessageList";
import Composer from "../composer/Composer";
import UsageStrip from "../UsageStrip";

import type {
    ChatAttachment,
    Message,
} from "@/types/chat";
import { Menu, Plus } from "lucide-react";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useChatScroll } from "@/hooks/useChatScroll";

import MobileSidebar from "../sidebar/mobile/MobileSidebar";

import { useChatSessionContext } from "@/hooks/useChatSessionContext";

import {
    MobileSearchSheet,
    MobileSearchInput,
    MobileSearchResults,
    MobileSearchEmpty,
} from "../search/mobile";

interface MobileLayoutProps {
    messages: Message[];
    input: string;
    files: ChatAttachment[];
    isLoading: boolean;
    onInputChange: (value: string) => void;
    onFilesChange: (files: ChatAttachment[]) => void;
    onSend: () => void;
    onStop: () => void;
}

export default function MobileLayout({
    messages,
    input,
    files,
    isLoading,
    onInputChange,
    onFilesChange,
    onSend,
    onStop,
}: MobileLayoutProps) {
    const hasMessages = messages.length > 0;
    const [sidebarOpen, setSidebarOpen] =
        useState(false);
    const [searchOpen, setSearchOpen] =
        useState(false);

    const [searchQuery, setSearchQuery] =
        useState("");

    const {
        createSession,
        sessions,
        selectSession,
        currentSession,
    } = useChatSessionContext();
    const {
        scrollRef,
        contentRef,
        isAtBottom,
        scrollToBottom,
    } = useChatScroll({
        messageCount: messages.length,
        conversationId: currentSession?.id ?? null,
        enabled: hasMessages,
    });

    return (
        <main
            role="main"
            className="
                relative
                
                flex
               min-h-dvh
h-dvh
                flex-col
                overflow-hidden
                bg-gradient-to-b
                from-[#02050B]
via-[#050914]
to-[#020307]
            "
        >
            {/* Mobile Header */}

            <header
                className="
        sticky
        top-0
        z-40

        shrink-0

        border-b
        border-white/5

        bg-[#050914]/85
        supports-[backdrop-filter]:bg-[#050914]/70

        backdrop-blur-3xl

        pl-[max(1rem,env(safe-area-inset-left))]
        pr-[max(1rem,env(safe-area-inset-right))]

        pt-[max(0.6rem,env(safe-area-inset-top))]
        pb-3
    "
            >
                <div
                    className="
                flex
                items-center
                justify-between
            "
                >
                    <button
                        type="button"
                        onClick={() =>
                            setSidebarOpen(true)
                        }
                        className="
group

flex

h-11
w-11

items-center
justify-center

rounded-2xl

border
border-white/10

bg-white/[0.045]

backdrop-blur-xl

transition-all
duration-200

active:scale-[0.96]

hover:border-cyan-400/25
hover:bg-white/[0.07]
hover:text-cyan-300
"
                    >
                        <Menu size={20} />
                    </button>

                    <div className="text-center">
                        <h1 className="text-base font-semibold text-white">
                            Nexus AI
                        </h1>

                        <p className="text-xs text-zinc-500">
                            {hasMessages
                                ? "Current Chat"
                                : "Start a new conversation"}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={createSession}
                        className="
group

flex

h-11
w-11

items-center
justify-center

rounded-2xl

border
border-white/10

bg-white/[0.045]

backdrop-blur-xl

transition-all
duration-200

active:scale-[0.96]

hover:border-cyan-400/25
hover:bg-white/[0.07]
hover:text-cyan-300
"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </header>


            <MobileSidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                onOpenSearch={() => {
                    setSidebarOpen(false);

                    requestAnimationFrame(() => {
                        setSearchOpen(true);
                    });
                }}
            />
            <MobileSearchSheet
                open={searchOpen}
                onClose={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                }}
            >
                <MobileSearchInput
                    value={searchQuery}
                    onChange={setSearchQuery}
                    onClose={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                    }}
                />

                {sessions.some((conversation) => {
                    const q = searchQuery
                        .trim()
                        .toLowerCase();

                    if (!q) return true;

                    if (
                        conversation.title
                            .toLowerCase()
                            .includes(q)
                    ) {
                        return true;
                    }

                    return conversation.messages?.some(
                        (message) =>
                            message.message
                                ?.toLowerCase()
                                .includes(q)
                    );
                }) ? (
                    <MobileSearchResults
                        conversations={sessions}
                        query={searchQuery}
                        onSelect={(id) => {
                            selectSession(id);

                            setSearchOpen(false);

                            setSearchQuery("");
                        }}
                    />
                ) : (
                    <MobileSearchEmpty
                        query={searchQuery}
                    />
                )}
            </MobileSearchSheet>

            {/* Scroll Area */}
            <div
                className="
        flex-1
        overflow-hidden

        will-change-transform

        [transform:translateZ(0)]
    "
            >
                <div
                    ref={scrollRef}
                    className="
        h-full

        overflow-y-auto
        overflow-x-hidden

        touch-pan-y

        overscroll-contain

        [overscroll-behavior-y:contain]

        [-webkit-overflow-scrolling:touch]

        [backface-visibility:hidden]
    "
                >
                    <div ref={contentRef}>
                        <WorkspaceHome hasMessages={hasMessages}>
                            <MessageList messages={messages} />

                            <div className="h-28 sm:h-24" />
                        </WorkspaceHome>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {!isAtBottom && (
                    <motion.button
                        initial={{ opacity: 0, y: 20, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        transition={{ duration: 0.22 }}
                        onClick={() => scrollToBottom()}
                        className="
    absolute

    left-1/2
    -translate-x-1/2

    bottom-[28%]

    z-30

    rounded-full

    border
    border-cyan-400/20

    bg-[#07131d]/90

    px-4
    py-2.5

    text-sm
    font-medium

    text-cyan-200

    backdrop-blur-xl

    shadow-[0_0_30px_rgba(34,211,238,0.15)]

    transition-all
    duration-300

    active:scale-95

    hover:border-cyan-300/40
    hover:bg-[#0b1726]
    hover:shadow-[0_0_45px_rgba(34,211,238,0.30)]
"
                    >
                        ↓ Jump to latest
                    </motion.button>
                )}
            </AnimatePresence>
            {/* Composer */}
            <footer
                className="
        relative

        shrink-0

        border-t
        border-white/5

        bg-[#050914]/92

        backdrop-blur-3xl

        pb-[max(0.55rem,env(safe-area-inset-bottom))]
    "
            >
                <div
                    className="
        pointer-events-none

        absolute

        inset-x-0
        -top-10

        h-10

        bg-gradient-to-t

        from-[#050914]
        to-transparent
    "
                />
                <div
                    className="
        mx-auto

        w-full

        max-w-[900px]

        pl-[max(.75rem,env(safe-area-inset-left))]
        pr-[max(.75rem,env(safe-area-inset-right))]

        py-2

        sm:px-4
        sm:py-3
    "
                >
                    <UsageStrip />
                        <Composer
                        value={input}
                        files={files}
                        loading={isLoading}
                        onChange={onInputChange}
                        onFilesChange={onFilesChange}
                        onSend={onSend}
                        onStop={onStop}
                    />
                </div>
            </footer>
        </main>
    );
}