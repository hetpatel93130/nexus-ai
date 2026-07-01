"use client";

import { useEffect, useRef } from "react";

import MessageBubble from "../MessageBubble";

import type { Message } from "@/types/chat";

interface MessageListProps {
    messages: Message[];
}

export default function MessageList({
    messages,
}: MessageListProps) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [messages]);

    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8">
            {messages.map((message) => (
                <MessageBubble
                    key={message.id}
                    message={message}
                />
            ))}

            <div ref={bottomRef} />
        </div>
    );
}