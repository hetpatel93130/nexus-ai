"use client";

import { memo } from "react";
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

import type { Message } from "@/types/chat";

interface MessageBubbleProps {
    message: Message;
}

function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.sender === "user";
    const routing = message.routing;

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
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            transition={{ duration: 0.35 }}
                                            className="mt-6 overflow-hidden rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-cyan-500/10 via-white/5 to-violet-500/10 backdrop-blur-2xl shadow-[0_0_50px_rgba(34,211,238,0.08)]"
                                        >
                                            {/* HEADER */}
                                            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">

                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">
                                                        <BrainCircuit className="h-5 w-5" />
                                                    </div>

                                                    <div>
                                                        <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">
                                                            Nexus Routing
                                                        </p>
                                                        <p className="text-sm font-semibold text-white">
                                                            Model Selection
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                                                    {(routing.score * 100).toFixed(0)}%
                                                </div>
                                            </div>

                                            {/* BODY */}
                                            <div className="grid gap-5 p-5 md:grid-cols-2">

                                                <div>
                                                    <p className="text-xs uppercase text-white/40">Model</p>
                                                    <p className="font-semibold text-white">
                                                        {routing.model}
                                                    </p>

                                                    <p className="mt-4 text-xs uppercase text-white/40">Provider</p>
                                                    <p className="text-white/80">
                                                        {routing.provider}
                                                    </p>
                                                </div>

                                                <div className="space-y-3">

                                                    <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <Gauge className="h-4 w-4 text-cyan-300" />
                                                            <span className="text-sm text-white/70">Score</span>
                                                        </div>
                                                        <span className="text-cyan-300 font-semibold">
                                                            {(routing.score * 100).toFixed(1)}
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <TimerReset className="h-4 w-4 text-cyan-300" />
                                                            <span className="text-sm text-white/70">Latency</span>
                                                        </div>
                                                        <span className="text-white">
                                                            {routing.latency
                                                                ? `${Math.round(routing.latency)} ms`
                                                                : "--"}
                                                        </span>
                                                    </div>

                                                </div>
                                            </div>

                                            {/* FOOTER */}
                                            <div className="border-t border-white/10 px-5 py-4">
                                                <p className="mb-3 text-xs uppercase text-white/40">
                                                    Why Nexus chose this
                                                </p>

                                                <div className="flex flex-wrap gap-2">

                                                    <div className="flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                                                        <Sparkles className="h-3.5 w-3.5" />
                                                        High Quality
                                                    </div>

                                                    <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                                                        <TimerReset className="h-3.5 w-3.5" />
                                                        Low Latency
                                                    </div>

                                                    <div className="flex items-center gap-2 rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                                                        <ShieldCheck className="h-3.5 w-3.5" />
                                                        Stable
                                                    </div>

                                                </div>
                                            </div>
                                        </motion.div>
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