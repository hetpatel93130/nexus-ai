"use client";

import MessageBubble from "../MessageBubble";
import type { Message } from "@/types/chat";

interface Props {
    messages: Message[];
}

export default function MessageList({ messages }: Props) {
    return (
        <div className="flex flex-col gap-7 px-4 py-10">

            {/* Top safe spacing (Apple UI breathing room) */}
            <div className="h-6" />

            {messages.map((message, index) => (
                <div
                    key={message.id}
                    className="animate-in fade-in slide-in-from-bottom-2 duration-300"
                    style={{
                        animationDelay: `${index * 40}ms`,
                    }}
                >
                    <MessageBubble message={message} />
                </div>
            ))}

            {/* Bottom space for composer dock */}
            <div className="h-36" />
        </div>
    );
}