"use client";

import { AnimatePresence, motion } from "framer-motion";
import { generateId } from "@/lib/utils/generateId";
import Sidebar from "../Sidebar";
import WorkspaceHome from "../workspace/WorkspaceHome";
import MessageList from "../messages/MessageList";
import Composer from "../composer/Composer";
import UsageStrip from "../UsageStrip";
import SearchPalette from "../search/SearchPalette";
import { ChevronRight } from "lucide-react";
import FloatingSidebarTrigger from "../sidebar/FloatingSidebarTrigger";
import { useChatScroll } from "@/hooks/useChatScroll";
import { useGlobalFileDrop } from "@/hooks/useGlobalFileDrop";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";
import { useClipboardFiles } from "@/hooks/useClipboardFiles";
import {
    useEffect,
    useState,
} from "react";


import type {
    ChatAttachment,
    Message,
} from "@/types/chat";


interface LayoutProps {
    messages: Message[];

    input: string;

    files: ChatAttachment[];

    isLoading: boolean;

    onInputChange: (value: string) => void;

    onFilesChange: (
        files: ChatAttachment[]
    ) => void;

    onSend: () => void;

    onStop: () => void;
}

export default function Layout({
    messages,
    input,
    files,
    isLoading,
    onInputChange,
    onFilesChange,
    onSend,
    onStop,
}: LayoutProps) {
    const hasMessages = messages.length > 0;

    const [searchOpen, setSearchOpen] =
        useState(false);
    const [sidebarOpen, setSidebarOpen] =
        useState(false);
    const {
        currentSession,
        sessions,
        selectSession,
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
    const addAttachments = (
        incomingFiles: File[]
    ) => {

        const attachments: ChatAttachment[] =
            incomingFiles.map((file) => ({
                id: generateId(),
                name: file.name,
                type: file.type,
                size: file.size,
                url: URL.createObjectURL(file),
                file,
            }));

        const existing = new Set(
            files.map(
                (f) => `${f.name}-${f.size}`
            )
        );

        const unique = attachments.filter(
            (f) =>
                !existing.has(
                    `${f.name}-${f.size}`
                )
        );

        onFilesChange([
            ...files,
            ...unique,
        ]);
    };
    const {
        isDragging,
    } = useGlobalFileDrop({
        disabled: isLoading,

        onFiles: addAttachments,

        onText: (text) => {
            onInputChange(
                input.trim()
                    ? `${input}\n${text}`
                    : text
            );
        },
    });
    useClipboardFiles({
        disabled: isLoading,
        onFiles: addAttachments,
    });
    useEffect(() => {
        return () => {
            files.forEach((file) =>
                URL.revokeObjectURL(file.url)
            );
        };
    }, [files]);
    useEffect(() => {
        const handleKeyDown = (
            event: KeyboardEvent
        ) => {
            if (
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === "k"
            ) {
                event.preventDefault();
                setSearchOpen(true);
            }

            if (event.key === "Escape") {
                setSearchOpen(false);
            }
        };

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () =>
            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
    }, []);


    return (
        <main
            className="
        relative
        flex
      h-dvh
min-h-dvh
        w-full
        overflow-hidden
        bg-gradient-to-b
       from-[#02050B]
via-[#050914]
to-[#020307]
    "
        >
            <AnimatePresence>
                {isDragging && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="
                pointer-events-none
                absolute
                inset-0
                z-[999]
                flex
                items-center
                justify-center
                bg-cyan-500/10
                backdrop-blur-md
            "
                    >
                        <motion.div
                            initial={{
                                scale: 0.92,
                                opacity: 0,
                            }}
                            animate={{
                                scale: 1,
                                opacity: 1,
                            }}
                            exit={{
                                scale: 0.95,
                                opacity: 0,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 30
                            }}
                            className="
                    rounded-3xl
                    border
                    border-cyan-400/30
                    bg-[#07131d]/95
                    px-12
                    py-10
                    shadow-[0_0_80px_rgba(34,211,238,0.18)]
                "
                        >
                            <div className="text-center">
                                <div className="mb-4 text-6xl">
                                    📎
                                </div>

                                <h2 className="text-2xl font-semibold text-white">
                                    Drop files to attach
                                </h2>

                                <p className="mt-2 text-zinc-300">
                                    Images, PDF, Word,
                                    Excel, Markdown & Text
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <AnimatePresence mode="wait">
                {sidebarOpen && (
                    <motion.div
                        key="sidebar"
                        initial={{
                            x: -320,
                            opacity: 0,
                        }}
                        animate={{
                            x: 0,
                            opacity: 1,
                        }}
                        exit={{
                            x: -320,
                            opacity: 0,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 280,
                            damping: 30,
                        }}
                    >
                        <Sidebar
                            onOpenSearch={() =>
                                setSearchOpen(true)
                            }
                            onClose={() =>
                                setSidebarOpen(false)
                            }
                        />
                    </motion.div>
                )}
            </AnimatePresence>
            <FloatingSidebarTrigger
                open={!sidebarOpen}
                onOpen={() => setSidebarOpen(true)}
            />

            {/* Main Chat Area */}

            <div className="relative z-0 flex flex-1 flex-col overflow-hidden">

                {/* Scroll Area */}
                <div
                    className="
        relative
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

    overscroll-contain

    [overscroll-behavior-y:contain]

    [scrollbar-gutter:stable]

    [backface-visibility:hidden]

    [-webkit-overflow-scrolling:touch]
"                        style={{
                            overflowAnchor: "none",
                        }}
                    >
                        <div ref={contentRef}>
                            <WorkspaceHome hasMessages={hasMessages}>
                                <MessageList messages={messages} />

                                <div className="h-24 sm:h-32 lg:h-40" />
                            </WorkspaceHome>
                        </div>
                    </div>

                    {/* Jump to Latest */}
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
                                    bottom-6
lg:bottom-8
                                    left-1/2
                                    z-30
                                    -translate-x-1/2

                                    rounded-full
                                    border
                                    border-cyan-400/20
                                    bg-[#07131d]/90
                                    px-4
py-2.5
lg:px-5
lg:py-3
                                    text-sm
                                    font-medium
                                    text-cyan-200
                                    backdrop-blur-xl
                                    shadow-[0_0_30px_rgba(34,211,238,0.15)]
                                    transition-all
                                    duration-300
                                    hover:border-cyan-300/40
                                    hover:bg-[#0b1726]
                                    hover:shadow-[0_0_45px_rgba(34,211,238,0.30)]
                                "
                            >
                                ↓ Jump to latest
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
                <SearchPalette
                    open={searchOpen}
                    conversations={sessions}
                    onClose={() =>
                        setSearchOpen(false)
                    }
                    onSelectConversation={(id) => {
                        selectSession(id);
                        setSearchOpen(false);
                    }}
                />

                {/* Composer Dock */}
                <footer
                    className="
        relative
        z-20

        shrink-0
        border-t
        border-white/5
        bg-[linear-gradient(to_bottom,rgba(8,15,25,.75),rgba(3,8,18,.95))]
        backdrop-blur-3xl
        pb-[max(0.75rem,env(safe-area-inset-bottom))]
    "
                >
                    <div className="pointer-events-none absolute -top-16 left-0 right-0 h-16 bg-gradient-to-t from-[#070B17] to-transparent" />

                    <div className="pointer-events-none absolute left-1/2 bottom-0 h-56 w-[700px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />

                    <div
                        className="
        mx-auto

        w-full

        max-w-[980px]

        px-3
            sm:px-5
            lg:px-6
            py-2
            sm:py-3
            lg:py-4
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

            </div>

        </main >
    );
}