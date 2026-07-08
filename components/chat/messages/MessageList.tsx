"use client";

import { memo } from "react";

import MessageBubble from "../MessageBubble";

import type { Message } from "@/types/chat";

interface Props {
    messages: Message[];
}

function MessageList({ messages }: Props) {
    return (
        <div className="flex flex-col gap-7 px-4 py-10">
            {/* Apple breathing room */}
            <div className="h-6 shrink-0" />

            {messages.map((message) => (
                <MessageBubble
                    key={message.id}
                    message={message}
                />
            ))}

            {/* Composer spacing */}
            <div className="h-36 shrink-0" />
        </div>
    );
}

export default memo(MessageList);