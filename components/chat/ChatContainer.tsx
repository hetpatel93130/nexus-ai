"use client";

import {
    useCallback,
    useRef,
    useState,
} from "react";

import Layout from "./layout/Layout";
import type { Message } from "@/types/chat";

export default function ChatContainer() {
    const [messages, setMessages] =
        useState<Message[]>([]);

    const [input, setInput] =
        useState("");

    const [isLoading, setIsLoading] =
        useState(false);
    const abortControllerRef =
        useRef<AbortController | null>(
            null
        );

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
            abortControllerRef.current =
                new AbortController();
            const response = await fetch(
                "/api/chat",
                {
                    method: "POST",

                    signal:
                        abortControllerRef.current.signal,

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

            const reader =
                response.body?.getReader();

            if (!reader) {
                throw new Error();
            }

            const decoder =
                new TextDecoder();

            let aiText = "";

            while (true) {
                const {
                    value,
                    done,
                } =
                    await reader.read();

                if (done) {
                    break;
                }
                const chunk = decoder.decode(value, {
                    stream: true,
                });

                const lines = chunk
                    .split("\n")
                    .filter(Boolean);

                for (const line of lines) {

                    const event = JSON.parse(line);

                    if (event.type === "routing") {

                        setMessages(previous =>
                            previous.map(message =>
                                message.status === "thinking"
                                    ? {
                                        ...message,
                                        routing: event.data,
                                    }
                                    : message
                            )
                        );

                        continue;
                    }

                    if (event.type === "token") {
                        aiText += event.data;
                    }

                }

                setMessages((previous) =>
                    previous.map((message) =>
                        message.status === "thinking" ||
                            message.status === "streaming"
                            ? {
                                ...message,
                                message: aiText,
                                routing: message.routing,
                                status: "streaming",
                            }
                            : message
                    )
                );
            }

            setMessages((previous) =>
                previous.map((message) =>
                    message.status === "thinking" ||
                        message.status === "streaming"
                        ? {
                            ...message,
                            status: "complete",
                        }
                        : message
                )
            );
        } catch {
            setMessages((previous) =>
                previous.map((message) =>
                    message.status === "thinking" ||
                        message.status === "streaming"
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
            abortControllerRef.current = null;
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