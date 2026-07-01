"use client";

import { useState } from "react";
import { Menu, Sparkles, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MessageBubble from "@/components/chat/MessageBubble";
import useChat from "@/hooks/useChat";

export default function ChatPage() {
    const {
        conversations,
        activeConversation,
        activeId,
        sendMessage,
        newChat,
        selectConversation,
    } = useChat();

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [input, setInput] = useState("");
    const [focused, setFocused] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;
        await sendMessage(input);
        setInput("");
    };

    return (
        <div className="fixed inset-0 flex overflow-hidden bg-[#05070F] text-white">

            {/* 🌌 WORLD CLASS BACKGROUND */}
            <div className="absolute inset-0">
                <div className="absolute w-[700px] h-[700px] bg-cyan-500/20 blur-[140px] rounded-full top-[-250px] left-[-200px]" />
                <div className="absolute w-[600px] h-[600px] bg-purple-500/20 blur-[140px] rounded-full bottom-[-250px] right-[-200px]" />
                <div className="absolute w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full top-[40%] left-[50%]" />
            </div>

            {/* SIDEBAR */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ x: -300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -300, opacity: 0 }}
                        className="relative z-10 w-80 h-full border-r border-white/10 bg-white/5 backdrop-blur-2xl p-4"
                    >
                        <button
                            onClick={newChat}
                            className="w-full mb-4 flex items-center justify-center gap-2 p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/20 hover:bg-cyan-500/20 transition"
                        >
                            <Sparkles size={16} />
                            New Chat
                        </button>

                        <div className="space-y-2">
                            {conversations.map((conv) => (
                                <div
                                    key={conv.id}
                                    onClick={() => selectConversation(conv.id)}
                                    className={`p-3 rounded-xl cursor-pointer text-sm transition ${activeId === conv.id
                                        ? "bg-cyan-500/15 border border-cyan-400/30"
                                        : "hover:bg-white/10"
                                        }`}
                                >
                                    {conv.title}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* MAIN */}
            <div className="relative z-10 flex flex-col flex-1 items-center">

                {/* HEADER */}
                <div className="w-full max-w-6xl h-16 flex items-center justify-between px-4 border-b border-white/10 bg-white/5 backdrop-blur-xl">

                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                    >
                        <Menu size={18} />
                    </button>

                    <div className="flex items-center gap-2 text-cyan-300 font-semibold">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                        Nexus AI • World Class
                    </div>
                </div>

                {/* CHAT AREA */}
                <div className="flex-1 w-full max-w-6xl overflow-y-auto p-6 space-y-4">

                    {/* EMPTY STATE (WORLD CLASS AI INTRO) */}
                    {(!activeConversation?.messages || activeConversation.messages.length <= 1) && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="h-full flex flex-col items-center justify-center text-center"
                        >
                            <div className="relative w-28 h-28 mb-6">
                                <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-xl animate-pulse" />
                                <div className="relative w-28 h-28 rounded-full border border-cyan-400/40 bg-white/5 flex items-center justify-center">
                                    <Bot size={42} className="text-cyan-300" />
                                </div>
                            </div>

                            <h1 className="text-3xl font-bold text-cyan-300">
                                Nexus AI 2.0
                            </h1>

                            <p className="text-white/50 mt-2 max-w-md">
                                A world-class AI assistant built for speed, intelligence, and creativity.
                            </p>
                        </motion.div>
                    )}

                    {/* MESSAGES */}
                    <AnimatePresence>
                        {activeConversation?.messages?.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <MessageBubble message={msg} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* INPUT (WORLD CLASS GLASS BAR) */}
                <div className="w-full max-w-6xl p-4">
                    <div
                        className={`flex items-center gap-2 p-4 rounded-2xl border transition-all backdrop-blur-2xl ${focused
                            ? "border-cyan-400/50 shadow-[0_0_60px_rgba(34,211,238,0.25)] bg-white/10"
                            : "border-white/10 bg-white/5"
                            }`}
                    >
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                            placeholder="Ask Nexus anything..."
                            className="flex-1 bg-transparent outline-none text-[16px]"
                        />

                        <button
                            onClick={handleSend}
                            className="px-5 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/30 hover:bg-cyan-500/30 transition"
                        >
                            Send
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}