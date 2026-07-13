"use client";

import { memo } from "react";

import MessageBubble from "../MessageBubble";

import type { Message } from "@/types/chat";

import { useIsMobile } from "@/hooks/useIsMobile";

interface Props {
    messages: Message[];
}

function MessageList({ messages }: Props) {
    const isMobile = useIsMobile() ?? false;
    return (
        <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="
                flex
                flex-col

                gap-4

sm:gap-6

lg:gap-7

               px-2.5


               pt-[max(0.35rem,env(safe-area-inset-top))]
                pb-6

               
                sm:px-4
                sm:pt-10
                sm:pb-10

                lg:px-6
            "
        >
            {/* Mobile breathing room */}
            <div className="h-1 shrink-0 sm:h-4" />

            {messages.map((message) => (
                <MessageBubble
                    key={message.id}
                    message={message}
                    isMobile={isMobile}
                />
            ))}

            {/* Composer spacing */}
            <div className="h-28 sm:h-36 lg:h-40 shrink-0" />
        </div>
    );
}

export default memo(MessageList);