"use client";

import WorkspaceHome from "../workspace/WorkspaceHome";
import MessageList from "../messages/MessageList";

import type { Message } from "@/types/chat";

interface LayoutProps {
    messages: Message[];
    input: string;
    isLoading: boolean;
    onInputChange: (value: string) => void;
    onSend: () => void;
}

export default function Layout({
    messages,
    input,
    isLoading,
    onInputChange,
    onSend,
}: LayoutProps) {
    const hasMessages = messages.length > 0;

    return (
        <WorkspaceHome
            input={input}
            isLoading={isLoading}
            hasMessages={hasMessages}
            onInputChange={onInputChange}
            onSend={onSend}
        >
            <MessageList messages={messages} />
        </WorkspaceHome>
    );
}