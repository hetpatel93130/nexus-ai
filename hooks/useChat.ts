"use client";

import { useEffect, useMemo, useState } from "react";
import type { Conversation, Message } from "@/types/chat";

const STORAGE_KEY = "nexus_conversations";

const INTRO: Message = {
    id: 1,
    sender: "ai",
    message: "👋 Hi, I'm Nexus AI. How can I help you today?",
};

function createConversation(): Conversation {
    return {
        id: Date.now(),
        title: "New Chat",
        messages: [INTRO],
    };
}

export default function useChat() {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeId, setActiveId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    /* ---------------- Load ---------------- */

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);

        if (stored) {
            const parsed: Conversation[] = JSON.parse(stored);

            setConversations(parsed);
            setActiveId(parsed[0]?.id ?? null);
            return;
        }

        const first = createConversation();

        setConversations([first]);
        setActiveId(first.id);
    }, []);

    /* ---------------- Save ---------------- */

    useEffect(() => {
        if (conversations.length === 0) return;

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(conversations)
        );
    }, [conversations]);

    /* ---------------- Active Conversation ---------------- */

    const activeConversation = useMemo(() => {
        return (
            conversations.find(
                (conversation) => conversation.id === activeId
            ) ?? null
        );
    }, [conversations, activeId]);

    /* ---------------- Conversations ---------------- */

    function newChat() {
        const conversation = createConversation();

        setConversations((previous) => [
            conversation,
            ...previous,
        ]);

        setActiveId(conversation.id);
    }

    function selectConversation(id: number) {
        setActiveId(id);
    }

    function renameConversation(
        id: number,
        title: string
    ) {
        const trimmed = title.trim();

        if (!trimmed) return;

        setConversations((previous) =>
            previous.map((conversation) =>
                conversation.id === id
                    ? {
                        ...conversation,
                        title: trimmed,
                    }
                    : conversation
            )
        );
    }

    function deleteConversation(id: number) {
        setConversations((previous) => {
            const filtered = previous.filter(
                (conversation) => conversation.id !== id
            );

            if (activeId === id) {
                setActiveId(filtered[0]?.id ?? null);
            }

            return filtered;
        });
    }

    /* ---------------- Send Message ---------------- */

    async function sendMessage(text: string) {
        if (!activeConversation) return;

        const content = text.trim();

        if (!content) return;

        setLoading(true);

        const userMessage: Message = {
            id: Date.now(),
            sender: "user",
            message: content,
        };

        const aiPlaceholderId = Date.now() + 1;

        const updatedMessages = [
            ...activeConversation.messages,
            userMessage,
        ];

        setConversations((previous) =>
            previous.map((conversation) =>
                conversation.id === activeConversation.id
                    ? {
                        ...conversation,
                        title:
                            conversation.title === "New Chat"
                                ? content.slice(0, 40)
                                : conversation.title,
                        messages: [
                            ...updatedMessages,
                            {
                                id: aiPlaceholderId,
                                sender: "ai",
                                message: "Thinking...",
                            },
                        ],
                    }
                    : conversation
            )
        );

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
                    messages: updatedMessages.map(
                        (message) => ({
                            role:
                                message.sender === "user"
                                    ? "user"
                                    : "assistant",
                            content: message.message,
                        })
                    ),
                }),
            });

            const data = await response.json();

            setConversations((previous) =>
                previous.map((conversation) =>
                    conversation.id ===
                        activeConversation.id
                        ? {
                            ...conversation,
                            messages:
                                conversation.messages.map(
                                    (message) =>
                                        message.id ===
                                            aiPlaceholderId
                                            ? {
                                                ...message,
                                                message:
                                                    data.message ??
                                                    "No response.",
                                            }
                                            : message
                                ),
                        }
                        : conversation
                )
            );
        } catch {
            setConversations((previous) =>
                previous.map((conversation) =>
                    conversation.id ===
                        activeConversation.id
                        ? {
                            ...conversation,
                            messages:
                                conversation.messages.map(
                                    (message) =>
                                        message.id ===
                                            aiPlaceholderId
                                            ? {
                                                ...message,
                                                message:
                                                    "Something went wrong. Please try again.",
                                            }
                                            : message
                                ),
                        }
                        : conversation
                )
            );
        } finally {
            setLoading(false);
        }
    }

    return {
        conversations,

        activeConversation,

        activeId,

        loading,

        sendMessage,

        newChat,

        selectConversation,

        renameConversation,

        deleteConversation,
    };
}