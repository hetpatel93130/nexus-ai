"use client";

import { Clock3 } from "lucide-react";
import type { ChatSession } from "@/types/chat";

interface Props {
    conversations: ChatSession[];
    activeConversationId: string | null;
    collapsed: boolean;

    onSelect: (id: string) => void;
    onRename: (id: string, title: string) => void;
    onDelete: (id: string) => void;
}

export default function ConversationList({
    conversations,
    activeConversationId,
    collapsed,
    onSelect,
}: Props) {
    return (
        <div className="flex h-full flex-col overflow-hidden">

            {/* HEADER */}
            {!collapsed && (
                <div className="px-5 pt-5 pb-3">
                    <div className="flex items-center gap-2">
                        <Clock3 size={14} className="text-neutral-500" />
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                            Recent Chats
                        </span>
                    </div>
                </div>
            )}

            {/* LIST */}
            <div className="flex-1 overflow-y-auto px-3 pb-5">
                <div className="space-y-1">

                    {conversations.map((conversation) => {
                        const isActive =
                            activeConversationId === conversation.id;

                        return (
                            <button
                                key={conversation.id}
                                onClick={() => onSelect(conversation.id)}
                                className={`
                                    group flex w-full items-center rounded-xl
                                    transition-all duration-200 ease-out

                                    ${isActive
                                        ? "bg-gradient-to-r from-cyan-500/10 to-transparent border border-cyan-400/30 text-white shadow-[0_0_20px_rgba(34,211,238,0.15)] backdrop-blur-xl"
                                        : "border border-transparent text-neutral-400 hover:bg-white/5 hover:text-white"
                                    }

                                    ${collapsed ? "justify-center p-3" : "px-3 py-3"}
                                `}
                            >
                                {/* COLLAPSED STATE */}
                                {collapsed ? (
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-xs font-semibold">
                                        {conversation.title?.charAt(0)?.toUpperCase()}
                                    </div>
                                ) : (
                                    /* EXPANDED STATE */
                                    <div className="min-w-0 flex-1 text-left">
                                        <p className="truncate text-sm font-medium">
                                            {conversation.title}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-neutral-500">
                                            {conversation.messages?.length
                                                ? conversation.messages[
                                                    conversation.messages.length - 1
                                                ].message.slice(0, 45)
                                                : "New chat"}
                                        </p>
                                    </div>
                                )}
                            </button>
                        );
                    })}

                </div>
            </div>
        </div>
    );
}