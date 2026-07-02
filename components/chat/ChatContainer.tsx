"use client";

import { useCallback, useState } from "react";

import Layout from "./layout/Layout";
import type { Message } from "@/types/chat";

export default function ChatContainer() {
    const [messages, setMessages] =
        useState<Message[]>([]);

    const [input, setInput] =
        useState("");

    const [isLoading, setIsLoading] =
        useState(false);

    const sendMessage = useCallback(async () => {
        const content = input.trim();

        if (!content || isLoading) return;

        const userMessage: Message = {
            id: Date.now(),
            sender: "user",
            message: content,
            status: "complete",
        };

        const thinkingMessage: Message = {
            id: Date.now() + 1,
            sender: "ai",
            message: "",
            status: "thinking",
        };

        setMessages((previous) => [
            ...previous,
            userMessage,
            thinkingMessage,
        ]);

        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch(
                "/api/chat",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        messages: [
                            ...messages.map(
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

                            {
                                role: "user",
                                content,
                            },
                        ],
                    }),
                }
            );

            if (!response.ok) {
                throw new Error();
            }

            const data =
                await response.json();

            setMessages((previous) =>
                previous.map((message) =>
                    message.status ===
                        "thinking"
                        ? {
                            ...message,
                            message:
                                data.message,
                            status:
                                "complete",
                        }
                        : message
                )
            );
        } catch {
            setMessages((previous) =>
                previous.map((message) =>
                    message.status ===
                        "thinking"
                        ? {
                            ...message,
                            message:
                                "Something went wrong while contacting Nexus AI.",
                            status:
                                "error",
                        }
                        : message
                )
            );
        } finally {
            setIsLoading(false);
        }
    }, [
        input,
        isLoading,
        messages,
    ]);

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