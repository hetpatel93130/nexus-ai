"use client";

import { useCallback, useState } from "react";

import Layout from "./layout/Layout";

import type { Message } from "@/types/chat";

export default function ChatContainer() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = useCallback(async () => {
        const content = input.trim();

        if (!content || isLoading) {
            return;
        }

        const userMessage: Message = {
            id: Date.now(),
            message: content,
            sender: "user",
        };

        const conversation = [
            ...messages,
            userMessage,
        ];

        setMessages(conversation);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
                    messages: conversation.map(
                        (message) => ({
                            role:
                                message.sender ===
                                    "user"
                                    ? "user"
                                    : "assistant",
                            content:
                                message.message,
                        })
                    ),
                }),
            });

            if (!response.ok) {
                throw new Error(
                    "Failed to generate response."
                );
            }

            const data =
                await response.json();

            const aiMessage: Message = {
                id: Date.now() + 1,
                message: data.message,
                sender: "ai",
            };

            setMessages((previous) => [
                ...previous,
                aiMessage,
            ]);
        } catch {
            const errorMessage: Message = {
                id: Date.now() + 1,
                message:
                    "Something went wrong while contacting Nexus AI.",
                sender: "ai",
            };

            setMessages((previous) => [
                ...previous,
                errorMessage,
            ]);
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading, messages]);

    return (
        <Layout
            messages={messages}
            input={input}
            isLoading={isLoading}
            onInputChange={setInput}
            onSend={sendMessage}
        />
    );
}