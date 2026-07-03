"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

import StreamingCursor from "./messages/StreamingCursor";
import ThinkingBubble from "../messages/ThinkingBubble";

import MarkdownRenderer from "./MarkdownRenderer";
import CopyButton from "./CopyButton";

import type { Message } from "@/types/chat";

interface MessageBubbleProps {
    message: Message;
}

function MessageBubble({
    message,
}: MessageBubbleProps) {
    const isUser = message.sender === "user";

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 14,
                filter: "blur(6px)",
            }}
            animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}
            transition={{
                duration: 0.28,
                ease: "easeOut",
            }}
            className={`flex w-full ${isUser ? "justify-end" : "justify-start"
                }`}
        >
            <div
                className={`flex w-full max-w-[92%] gap-4 ${isUser ? "flex-row-reverse" : ""
                    }`}
            >
                {/* Avatar */}
                <div
                    className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-xl ${isUser
                        ? "border-cyan-400/20 bg-cyan-500/10 text-cyan-300"
                        : "border-violet-400/20 bg-violet-500/10 text-violet-300"
                        }`}
                >
                    {isUser ? (
                        <User className="h-5 w-5" />
                    ) : (
                        <Bot className="h-5 w-5" />
                    )}
                </div>

                {/* Content */}
                <div
                    className={`group flex flex-1 flex-col ${isUser ? "items-end" : "items-start"
                        }`}
                >
                    {!isUser && (
                        <div className="mb-2 flex items-center gap-2 px-2">
                            <span className="text-sm font-semibold text-white">
                                Nexus
                            </span>

                            <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-cyan-300">
                                Alpha 2.0
                            </span>
                        </div>
                    )}

                    <div
                        className={`w-full overflow-hidden rounded-3xl border backdrop-blur-2xl ${isUser
                            ? "border-cyan-400/20 bg-cyan-500/10"
                            : "border-white/10 bg-white/5"
                            }`}
                    >
                        <div className="px-6 py-5">
                            {isUser ? (
                                <p className="whitespace-pre-wrap break-words text-[15px] leading-8 text-white">
                                    {message.message}
                                </p>
                            ) : message.status === "thinking" ? (
                                <ThinkingBubble />
                            ) : (
                                <div>
                                    <MarkdownRenderer
                                        content={message.message}
                                    />

                                    {message.status === "streaming" && (
                                        <StreamingCursor />
                                    )}

                                    {message.routing && (
                                        <div className="mt-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                                            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                                                🧠 Nexus Selected
                                            </div>

                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div className="text-white/60">Model</div>
                                                <div className="text-white">
                                                    {message.routing.model}
                                                </div>

                                                <div className="text-white/60">Provider</div>
                                                <div className="text-white">
                                                    {message.routing.provider}
                                                </div>

                                                <div className="text-white/60">Score</div>
                                                <div className="text-cyan-300">
                                                    {(message.routing.score * 100).toFixed(1)}
                                                </div>

                                                <div className="text-white/60">Latency</div>
                                                <div className="text-white">
                                                    {message.routing.latency
                                                        ? `${Math.round(message.routing.latency)} ms`
                                                        : "--"}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {!isUser &&
                        message.status === "complete" && (
                            <div className="mt-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                <CopyButton
                                    text={message.message}
                                    label="Copy Response"
                                />
                            </div>
                        )}
                </div>
            </div>
        </motion.div>
    );
}

export default memo(MessageBubble);