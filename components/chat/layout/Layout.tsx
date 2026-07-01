"use client";

import { useState } from "react";
import ChatEmptyState from "@/components/chat/ChatEmptyState";
import Sidebar from "@/components/chat/Sidebar";
import ChatHeader from "@/components/chat/ChatHeader";
import Composer from "@/components/chat/composer/Composer";
import MessageBubble from "@/components/chat/MessageBubble";

import useChat from "@/hooks/useChat";

export default function Layout() {
    const {
        conversations,
        activeConversation,
        activeId,
        sendMessage,
        newChat,
        selectConversation,
        renameConversation,
        deleteConversation,
    } = useChat();

    const [collapsed, setCollapsed] = useState(false);
    const [input, setInput] = useState("");

    async function handleSend() {
        if (!input.trim()) return;

        await sendMessage(input);
        setInput("");
    }

    return (
        <div className="relative flex h-dvh overflow-hidden bg-[#05070F] text-white">
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-48 -top-48 h-[700px] w-[700px] rounded-full bg-cyan-500/15 blur-[180px]" />

                <div className="absolute -bottom-52 -right-52 h-[650px] w-[650px] rounded-full bg-blue-500/10 blur-[180px]" />

                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/5 blur-[180px]" />
            </div>

            {/* Sidebar */}
            <div className="relative z-10 shrink-0">
                <Sidebar
                    collapsed={collapsed}
                    onToggle={() => setCollapsed(!collapsed)}
                    conversations={conversations}
                    activeConversationId={activeId}
                    onConversationSelect={selectConversation}
                    onNewChat={newChat}
                    onRenameConversation={renameConversation}
                    onDeleteConversation={deleteConversation}
                />
            </div>

            {/* Workspace */}
            <main className="relative z-10 flex min-w-0 flex-1 flex-col">
                <ChatHeader
                    onToggleSidebar={() =>
                        setCollapsed(!collapsed)
                    }
                />

                <section className="flex-1 overflow-y-auto px-8 py-8">
                    {activeConversation?.messages.length ? (
                        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
                            {activeConversation.messages.map((message) => (
                                <MessageBubble
                                    key={message.id}
                                    message={message}
                                />
                            ))}
                        </div>
                    ) : (
                        <ChatEmptyState />
                    )}
                </section>

                <div className="border-t border-white/10 p-6">
                    <div className="mx-auto w-full max-w-4xl">
                        <Composer
                            value={input}
                            onChange={setInput}
                            onSend={handleSend}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}