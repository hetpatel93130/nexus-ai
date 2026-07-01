"use client";

import { useEffect, useState } from "react";
import type { Message, Conversation } from "@/types/chat";

const STORAGE_KEY = "nexus_conversations";

const INTRO: Message = {
    id: 1,
    sender: "ai",
    message: "👋 Hi, I’m Nexus AI. How can I help you today?",
};

export default function useChat() {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeId, setActiveId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);

        if (stored) {
            const parsed: Conversation[] = JSON.parse(stored);
            setConversations(parsed);
            setActiveId(parsed[0]?.id ?? null);
        } else {
            const first: Conversation = {
                id: Date.now(),
                title: "New Chat",
                messages: [INTRO],
            };

            setConversations([first]);
            setActiveId(first.id);
        }
    }, []);

    useEffect(() => {
        if (conversations.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
        }
    }, [conversations]);

    const activeConversation =
        conversations.find((c) => c.id === activeId) || null;

    const sendMessage = async (text: string) => {
        if (!activeId || !text.trim()) return;

        setLoading(true);

        const userMsg: Message = {
            id: Date.now(),
            sender: "user",
            message: text,
        };

        const aiId = Date.now() + 1;

        // Add user + empty AI message
        setConversations((prev) =>
            prev.map((conv) =>
                conv.id !== activeId
                    ? conv
                    : {
                        ...conv,
                        messages: [
                            ...conv.messages,
                            userMsg,
                            {
                                id: aiId,
                                sender: "ai",
                                message: "Thinking...",
                            },
                        ],
                    }
            )
        );

        const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                messages: conversations
                    .find((c) => c.id === activeId)
                    ?.messages.concat(userMsg)
                    .map((m) => ({
                        role: m.sender === "user" ? "user" : "assistant",
                        content: m.message,
                    })),
            }),
        });

        const data = await res.json();

        const aiMsg: Message = {
            id: aiId,
            sender: "ai",
            message: data.message || "No response",
        };

        setConversations((prev) =>
            prev.map((conv) =>
                conv.id !== activeId
                    ? conv
                    : {
                        ...conv,
                        messages: conv.messages.map((m) =>
                            m.id === aiId ? aiMsg : m
                        ),
                    }
            )
        );

        setLoading(false);
    };
    const newChat = () => {
        const c: Conversation = {
            id: Date.now(),
            title: "New Chat",
            messages: [INTRO],
        };

        setConversations((prev) => [c, ...prev]);
        setActiveId(c.id);
    };

    const selectConversation = (id: number) => setActiveId(id);

    const deleteConversation = (id: number) => {
        setConversations((prev) => {
            const filtered = prev.filter((c) => c.id !== id);
            if (activeId === id) setActiveId(filtered[0]?.id || null);
            return filtered;
        });
    };

    return {
        conversations,
        activeConversation,
        activeId,
        loading,
        sendMessage,
        newChat,
        selectConversation,
        deleteConversation,
    };
}