"use client";

import { Clock3 } from "lucide-react";
import type { Conversation } from "@/types/chat";

interface Props {
    conversations: Conversation[];
    activeConversationId: number | null;
    collapsed: boolean;

    onSelect: (id: number) => void;
    onRename: (id: number, title: string) => void;
    onDelete: (id: number) => void;
}

export default function ConversationList({
    conversations,
    activeConversationId,
    collapsed,
    onSelect,
}: Props) {
    return (
        <div className="flex h-full flex-col overflow-hidden">

            {!collapsed && (
                <div className="px-5 pt-5 pb-2">
                    <div className="flex items-center gap-2">
                        <Clock3
                            size={14}
                            className="text-neutral-500"
                        />

                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                            Recent Chats
                        </span>
                    </div>
                </div>
            )}

            <div className="flex-1 overflow-y-auto px-3 pb-5">
                <div className="space-y-1">
                    {conversations.map((conversation) => (
                        <button
                            key={conversation.id}
                            onClick={() => onSelect(conversation.id)}
                            className={`
                                group
                                flex
                                w-full
                                items-center
                                rounded-xl
                                transition-all
                                duration-200
                                ${activeConversationId === conversation.id
                                    ? "bg-cyan-500/10 border border-cyan-500/20 text-white"
                                    : "border border-transparent text-neutral-400 hover:bg-white/5 hover:text-white"
                                }
                                ${collapsed
                                    ? "justify-center p-3"
                                    : "px-3 py-3"
                                }
                            `}
                        >
                            {collapsed ? (
                                <div
                                    className="
                                        flex
                                        h-8
                                        w-8
                                        items-center
                                        justify-center
                                        rounded-lg
                                        bg-white/5
                                        text-xs
                                        font-semibold
                                    "
                                >
                                    {conversation.title
                                        .charAt(0)
                                        .toUpperCase()}
                                </div>
                            ) : (
                                <div className="min-w-0 flex-1 text-left">
                                    <p className="truncate text-sm font-medium">
                                        {conversation.title}
                                    </p>

                                    <p className="mt-1 truncate text-xs text-neutral-500">
                                        Continue conversation
                                    </p>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}