"use client";

import WorkspaceHome from "../workspace/WorkspaceHome";
import MessageList from "../messages/MessageList";
import Composer from "../composer/Composer";

import type {
    ChatAttachment,
    Message,
} from "@/types/chat";
import { Menu, Plus } from "lucide-react";

interface MobileLayoutProps {
    messages: Message[];
    input: string;
    files: ChatAttachment[];
    isLoading: boolean;
    onInputChange: (value: string) => void;
    onFilesChange: (files: ChatAttachment[]) => void;
    onSend: () => void;
}

export default function MobileLayout({
    messages,
    input,
    files,
    isLoading,
    onInputChange,
    onFilesChange,
    onSend,
}: MobileLayoutProps) {
    const hasMessages = messages.length > 0;
    const showHeader = hasMessages;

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

            {showHeader && (
                <header
                    className="
            shrink-0

            border-b
            border-white/5

            bg-[#050914]/92

            backdrop-blur-2xl

            px-4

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
                            className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center

                    rounded-2xl

                    border
                    border-white/10

                    bg-white/[0.05]
                "
                        >
                            <Menu size={20} />
                        </button>

                        <div className="text-center">
                            <h1 className="text-base font-semibold text-white">
                                Nexus AI
                            </h1>

                            <p className="text-xs text-zinc-500">
                                Current Chat
                            </p>
                        </div>

                        <button
                            className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center

                    rounded-2xl

                    border
                    border-white/10

                    bg-white/[0.05]
                "
                        >
                            <Plus size={20} />
                        </button>
                    </div>
                </header>
            )}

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
                    className="
                        h-full
                       overflow-y-auto
overflow-x-hidden

overscroll-contain

[-webkit-overflow-scrolling:touch]

scroll-smooth
                    "
                >
                    <WorkspaceHome hasMessages={hasMessages}>
                        <MessageList messages={messages} />

                        <div className="h-28 sm:h-24" />
                    </WorkspaceHome>
                </div>
            </div>

            {/* Composer */}
            <footer
                className="
                    shrink-0
                    border-t
                   border-white/5
                   bg-[#050914]/92
                    backdrop-blur-2xl

                    pb-[max(0.55rem,env(safe-area-inset-bottom))]
                "
            >
                <div
                    className="
                        mx-auto
                        w-full
                       max-w-[900px]

                        px-3
sm:px-4

py-2
sm:py-3
                    "
                >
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
        </main>
    );
}