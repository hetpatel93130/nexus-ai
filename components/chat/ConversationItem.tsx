"use client";

import { useEffect, useRef, useState } from "react";

import { motion } from "framer-motion";
import { Check, MoreHorizontal, X } from "lucide-react";

import ConversationMenu from "./ConversationMenu";

interface Conversation {
    id: number;
    title: string;
    messages: unknown[];
    createdAt: number;
    updatedAt: number;
}

interface ConversationItemProps {
    conversation: Conversation;
    active: boolean;
    collapsed: boolean;

    onSelect: (id: number) => void;
    onRename: (id: number, title: string) => void;
    onDelete: (id: number) => void;
}

export default function ConversationItem({
    conversation,
    active,
    collapsed,
    onSelect,
    onRename,
    onDelete,
}: ConversationItemProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(conversation.title);

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setTitle(conversation.title);
    }, [conversation.title]);

    useEffect(() => {
        if (editing) {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
    }, [editing]);

    function saveRename() {
        const trimmed = title.trim();

        if (trimmed.length > 0 && trimmed !== conversation.title) {
            onRename(conversation.id, trimmed);
        } else {
            setTitle(conversation.title);
        }

        setEditing(false);
        setMenuOpen(false);
    }

    function cancelRename() {
        setTitle(conversation.title);
        setEditing(false);
    }

    return (
        <div className="relative group px-2">
            <motion.div
                whileHover={{ x: collapsed ? 0 : 2 }}
                transition={{ duration: 0.15 }}
            >
                <div
                    role="button"
                    tabIndex={0}
                    aria-current={active}
                    onClick={() => onSelect(conversation.id)}
                    onKeyDown={(e) => {
                        if (editing) return;

                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onSelect(conversation.id);
                        }
                    }}
                    className={`
                        flex
                        w-full
                        items-center
                        rounded-xl
                        transition-all
                        duration-200
                        cursor-pointer
                        ${active
                            ? "bg-neutral-800 text-white"
                            : "text-neutral-300 hover:bg-neutral-800/60 hover:text-white"}
                        ${collapsed ? "justify-center p-3" : "px-3 py-2.5"}
                    `}
                >
                    {collapsed ? (
                        <span
                            className="
                                flex
                                h-8
                                w-8
                                items-center
                                justify-center
                                rounded-lg
                                bg-neutral-700
                                text-xs
                                font-semibold
                            "
                        >
                            {conversation.title.charAt(0).toUpperCase()}
                        </span>
                    ) : editing ? (
                        <div
                            className="flex w-full items-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <input
                                ref={inputRef}
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                                onKeyDown={(e) => {
                                    e.stopPropagation();

                                    if (e.key === "Enter") {
                                        saveRename();
                                    }

                                    if (e.key === "Escape") {
                                        cancelRename();
                                    }
                                }}
                                className="
                                    flex-1
                                    rounded-md
                                    border
                                    border-neutral-700
                                    bg-neutral-900
                                    px-2
                                    py-1
                                    text-sm
                                    outline-none
                                    focus:border-neutral-500
                                "
                            />

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    saveRename();
                                }}
                                className="
                                    rounded-md
                                    p-1
                                    text-green-400
                                    transition-colors
                                    hover:bg-neutral-700
                                "
                            >
                                <Check className="h-4 w-4" />
                            </button>

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    cancelRename();
                                }}
                                className="
                                    rounded-md
                                    p-1
                                    text-red-400
                                    transition-colors
                                    hover:bg-neutral-700
                                "
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    ) : (
                        <>
                            <span
                                className="
                                    flex-1
                                    truncate
                                    text-left
                                    text-sm
                                "
                            >
                                {conversation.title}
                            </span>

                            <button
                                type="button"
                                aria-label="Conversation options"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setMenuOpen((prev) => !prev);
                                }}
                                className="
                                    ml-2
                                    rounded-md
                                    p-1.5
                                    opacity-0
                                    transition-all
                                    hover:bg-neutral-700
                                    group-hover:opacity-100
                                    focus:opacity-100
                                "
                            >
                                <MoreHorizontal className="h-4 w-4" />
                            </button>
                        </>
                    )}
                </div>
            </motion.div>

            {!collapsed && (
                <ConversationMenu
                    open={menuOpen}
                    onClose={() => setMenuOpen(false)}
                    onRename={() => {
                        setMenuOpen(false);
                        setEditing(true);
                    }}
                    onDelete={() => {
                        setMenuOpen(false);
                        onDelete(conversation.id);
                    }}
                />
            )}
        </div>
    );
}