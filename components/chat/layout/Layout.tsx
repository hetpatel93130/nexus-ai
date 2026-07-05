"use client";

import { AnimatePresence, motion } from "framer-motion";

import Sidebar from "../Sidebar";
import WorkspaceHome from "../workspace/WorkspaceHome";
import MessageList from "../messages/MessageList";
import Composer from "../composer/Composer";

import { useSmartScroll } from "@/hooks/useSmartScroll";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";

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
}

export default function Layout({
    messages,
    input,
    files,
    isLoading,
    onInputChange,
    onFilesChange,
    onSend,
}: LayoutProps) {
    const hasMessages = messages.length > 0;

    const {
        scrollRef,
        isAtBottom,
        scrollToBottom,
    } = useSmartScroll(messages);

    const { currentSession } =
        useChatSessionContext();

    return (
        <main className="flex h-screen w-full overflow-hidden bg-gradient-to-b from-[#030712] via-[#070B17] to-black">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Chat Area */}
            <div className="relative flex flex-1 flex-col overflow-hidden">

                {/* Scroll Area */}
                <div className="relative flex-1 overflow-hidden">
                    <div
                        ref={scrollRef}
                        className="h-full overflow-y-auto overflow-x-hidden"
                    >
                        <WorkspaceHome hasMessages={hasMessages}>
                            <MessageList messages={messages} />

                            {/* Bottom Spacer */}
                            <div className="h-48" />
                        </WorkspaceHome>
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
                                    bottom-8
                                    left-1/2
                                    z-30
                                    -translate-x-1/2

                                    rounded-full
                                    border
                                    border-cyan-400/20
                                    bg-[#07131d]/90
                                    px-5
                                    py-3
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

                {/* Composer Dock */}
                <footer className="relative shrink-0 border-t border-cyan-400/10 bg-[linear-gradient(to_bottom,rgba(8,15,25,.75),rgba(3,8,18,.95))] backdrop-blur-3xl pb-4">

                    <div className="pointer-events-none absolute -top-16 left-0 right-0 h-16 bg-gradient-to-t from-[#070B17] to-transparent" />

                    <div className="pointer-events-none absolute left-1/2 bottom-0 h-56 w-[700px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />

                    <div className="mx-auto w-full max-w-5xl px-6 py-4">
                        <Composer
                            value={input}
                            files={files}
                            loading={isLoading}
                            onChange={onInputChange}
                            onFilesChange={onFilesChange}
                            onSend={onSend}
                        />
                    </div>
                </footer>
            </div>
        </main>
    );
}