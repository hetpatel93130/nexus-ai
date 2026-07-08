"use client";

import { memo, useState } from "react";
import { motion } from "framer-motion";
import {
    Bot,
    User,
    BrainCircuit,
    Gauge,
    Sparkles,
    TimerReset,
    ShieldCheck,
} from "lucide-react";

import StreamingCursor from "./messages/StreamingCursor";
import ThinkingBubble from "../messages/ThinkingBubble";
import MarkdownRenderer from "./MarkdownRenderer";
import CopyButton from "./CopyButton";
import RoutingPill from "./routing/RoutingPill";
import RoutingDetails from "./routing/RoutingDetails";

import type { Message } from "@/types/chat";

interface MessageBubbleProps {
    message: Message;
}

function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.sender === "user";
    const routing = message.routing;
    const [routingOpen, setRoutingOpen] =
        useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
        >
            <div className={`flex w-full max-w-[92%] gap-4 ${isUser ? "flex-row-reverse" : ""}`}>

                {/* Avatar */}
                <div
                    className={`mt-1 flex h-10 w-10 items-center justify-center rounded-2xl border backdrop-blur-xl ${isUser
                        ? "border-cyan-300/25 bg-cyan-500/10 text-cyan-300"
                        : "border-violet-400/20 bg-violet-500/10 text-violet-300"
                        }`}
                >
                    {isUser ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                </div>

                {/* Content */}
                <div className={`group flex flex-1 flex-col ${isUser ? "items-end" : "items-start"}`}>

                    {/* AI Header */}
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

                    {/* Message Card */}
                    <div
                        className={`w-full overflow-hidden rounded-3xl border backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-[1px] ${isUser
                            ? "border-cyan-300/25 bg-gradient-to-br from-cyan-500/10 to-cyan-500/5"
                            : "border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02]"
                            }`}
                    >
                        <div className="px-6 py-5">

                            {/* USER */}
                            {isUser ? (
                                <p className="whitespace-pre-wrap break-words text-[15px] leading-7 text-white">
                                    {message.message}
                                </p>
                            ) : message.status === "thinking" ? (
                                <ThinkingBubble />
                            ) : (
                                <div>
                                    <MarkdownRenderer content={message.message} />

                                    {/* streaming cursor */}
                                    {message.status !== "complete" &&
                                        message.status !== "error" && (
                                            <StreamingCursor />
                                        )}

                                    {/* ROUTING PANEL (FIXED & SAFE) */}
                                    {routing && message.status === "complete" && (
                                        <>
                                            <RoutingPill
                                                model={routing.model}
                                                expanded={routingOpen}
                                                onToggle={() =>
                                                    setRoutingOpen((value) => !value)
                                                }
                                            />

                                            <>
                                                {console.log("ROUTING:", routing)}

                                                <RoutingDetails
                                                    open={routingOpen}
                                                    routing={routing}
                                                />
                                            </>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* COPY */}
                    {!isUser && message.status === "complete" && (
                        <div className="mt-2 opacity-0 group-hover:opacity-100 transition">
                            <CopyButton text={message.message} label="Copy Response" />
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

export default memo(MessageBubble);