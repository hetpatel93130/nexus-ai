"use client";

import {
    useEffect,
    useMemo,
    useRef,
    useState,
    KeyboardEvent,
} from "react";

import { AnimatePresence, motion } from "framer-motion";
import {
    Clock3,
    Command,
    MessageSquare,
    Search,
} from "lucide-react";

import type { ChatSession } from "@/types/chat";

export interface SearchPaletteProps {
    open: boolean;
    conversations: ChatSession[];
    onClose: () => void;
    onSelectConversation: (id: string) => void;
}

export default function SearchPalette({
    open,
    conversations,
    onClose,
    onSelectConversation,
}: SearchPaletteProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => {
        if (!open) {
            setQuery("");
            setSelectedIndex(0);
            return;
        }

        const id = requestAnimationFrame(() => {
            inputRef.current?.focus();
            inputRef.current?.select();
        });

        return () => cancelAnimationFrame(id);
    }, [open]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();

        if (!q) {
            return conversations;
        }

        return conversations.filter((conversation) => {
            const title = conversation.title?.toLowerCase() ?? "";

            const latest =
                conversation.messages?.length
                    ? conversation.messages[
                        conversation.messages.length - 1
                    ].message.toLowerCase()
                    : "";

            return (
                title.includes(q) ||
                latest.includes(q)
            );
        });
    }, [query, conversations]);
    useEffect(() => {
        if (!open) return;

        const item =
            listRef.current?.querySelector<HTMLElement>(
                `[data-index="${selectedIndex}"]`
            );

        item?.scrollIntoView({
            block: "nearest",
            behavior: "smooth",
        });
    }, [selectedIndex, open]);

    useEffect(() => {
        if (selectedIndex >= filtered.length) {
            setSelectedIndex(0);
        }
    }, [filtered.length, selectedIndex]);

    useEffect(() => {
        if (!open) return;

        const handleKey = (event: KeyboardEvent | globalThis.KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
            }
        };

        window.addEventListener("keydown", handleKey);

        return () =>
            window.removeEventListener(
                "keydown",
                handleKey
            );
    }, [open, onClose]);

    const handleKeyDown = (
        event: KeyboardEvent<HTMLInputElement>
    ) => {
        if (!filtered.length) return;

        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                setSelectedIndex((v) =>
                    v === filtered.length - 1
                        ? 0
                        : v + 1
                );
                break;

            case "ArrowUp":
                event.preventDefault();
                setSelectedIndex((v) =>
                    v === 0
                        ? filtered.length - 1
                        : v - 1
                );
                break;

            case "Enter":
                event.preventDefault();

                onSelectConversation(
                    filtered[selectedIndex].id
                );

                onClose();
                break;
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        className="fixed inset-0 z-[90] bg-black/55 backdrop-blur-xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 18,
                            scale: 0.97,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: 12,
                            scale: 0.98,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 280,
                            damping: 28,
                        }}
                        className="fixed left-1/2 top-[12vh] z-[100] w-full max-w-2xl -translate-x-1/2 px-5"
                    >
                        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A0F18]/90 shadow-2xl backdrop-blur-3xl">
                            <div className="flex items-center gap-4 border-b border-white/10 px-6 py-5">
                                <Search
                                    size={20}
                                    className="text-cyan-300"
                                />

                                <input
                                    ref={inputRef}
                                    value={query}
                                    onChange={(e) =>
                                        setQuery(
                                            e.target.value
                                        )
                                    }
                                    onKeyDown={
                                        handleKeyDown
                                    }
                                    placeholder="Search conversations..."
                                    className="flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/35"
                                />

                                <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-white/45">
                                    <Command size={12} />
                                    K
                                </div>
                            </div>

                            <div className="max-h-[420px] overflow-y-auto p-3">
                                {filtered.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center py-16 text-center">
                                        <Search
                                            className="mb-4 text-white/20"
                                            size={28}
                                        />

                                        <p className="text-white/70">
                                            No conversations found
                                        </p>

                                        <p className="mt-1 text-sm text-white/35">
                                            Try another keyword.
                                        </p>
                                    </div>
                                ) : (
                                    <div
                                        ref={listRef}
                                        className="space-y-2"
                                    >
                                        {filtered.map(
                                            (
                                                conversation,
                                                index
                                            ) => (
                                                <button
                                                    data-index={index}
                                                    key={
                                                        conversation.id
                                                    }
                                                    onClick={() => {
                                                        onSelectConversation(
                                                            conversation.id
                                                        );
                                                        onClose();
                                                    }}
                                                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${index ===
                                                        selectedIndex
                                                        ? "border-cyan-400/30 bg-cyan-500/10"
                                                        : "border-transparent hover:border-white/10 hover:bg-white/5"
                                                        }`}
                                                >
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                                                        <MessageSquare
                                                            size={
                                                                18
                                                            }
                                                            className="text-cyan-300"
                                                        />
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <div className="truncate font-medium text-white">
                                                            {conversation.title ||
                                                                "New Conversation"}
                                                        </div>

                                                        <div className="mt-1 truncate text-sm text-white/45">
                                                            {conversation
                                                                .messages
                                                                ?.length
                                                                ? conversation
                                                                    .messages[
                                                                    conversation
                                                                        .messages
                                                                        .length -
                                                                    1
                                                                ]
                                                                    .message
                                                                : "No messages yet"}
                                                        </div>
                                                    </div>

                                                    <Clock3
                                                        size={
                                                            15
                                                        }
                                                        className="text-white/25"
                                                    />
                                                </button>
                                            )
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}