"use client";

import { useCallback, useMemo, useState } from "react";
import { Clock3, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

import PremiumDeleteDialog from "../sidebar/premium/PremiumDeleteDialog";
import PremiumConversationItem from "../sidebar/premium/PremiumConversationItem";
import PremiumEmptyState from "../sidebar/premium/PremiumEmptyState";
import PremiumSidebarSection from "../sidebar/premium/PremiumSidebarSection";
import MobileConversationItem from "./sidebar/mobile/MobileConversationItem";
import { useIsMobile } from "@/hooks/useIsMobile";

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
    onRename,
    onDelete,
}: Props) {
    const [editingConversationId, setEditingConversationId] =
        useState<string | null>(null);

    const [pendingDeleteId, setPendingDeleteId] =
        useState<string | null>(null);
    const isMobile = useIsMobile() ?? false;

    const ConversationItem = isMobile
        ? MobileConversationItem
        : PremiumConversationItem;

    const pendingConversation = useMemo(
        () =>
            conversations.find(
                (conversation) =>
                    conversation.id === pendingDeleteId
            ) ?? null,
        [conversations, pendingDeleteId]
    );

    const handleDelete = useCallback((id: string) => {
        setPendingDeleteId(id);
    }, []);

    const confirmDelete = useCallback(() => {
        if (!pendingDeleteId) return;

        onDelete(pendingDeleteId);
        setPendingDeleteId(null);
    }, [pendingDeleteId, onDelete]);

    if (collapsed) {
        return (
            <div className="flex h-full min-h-0 flex-col">
                <div className="flex-1 overflow-y-auto px-3 py-4">
                    <div className="flex flex-col items-center gap-3">
                        {conversations.map((conversation, index) => {
                            const active =
                                activeConversationId ===
                                conversation.id;

                            return (
                                <motion.button
                                    key={conversation.id}
                                    layout
                                    initial={{
                                        opacity: 0,
                                        scale: 0.9,
                                        y: 6,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 280,
                                        damping: 24,
                                        delay: Math.min(index, 8) * 0.02,
                                    }}
                                    onClick={() =>
                                        onSelect(conversation.id)
                                    }
                                    title={conversation.title}
                                    className={`
                                        group
                                        relative
                                        flex
                                        h-[50px]
w-[50px]
                                        items-center
                                        justify-center
                                        overflow-hidden
                                        rounded-2xl
                                        border
                                        backdrop-blur-xl
                                        transition-[background-color,border-color,box-shadow,transform]
duration-200
                                        active:scale-[0.96]

                                        ${active
                                            ? `
                                                    border-cyan-400/35
                                                    bg-cyan-500/12
                                                    shadow-[0_0_24px_rgba(34,211,238,0.18)]
                                                  `
                                            : `
                                                    border-white/8
                                                    bg-white/[0.04]
                                                    hover:border-white/15
                                                    hover:bg-white/[0.07]
                                                  `
                                        }
                                    `}
                                >
                                    <div
                                        className={`
                                            absolute
                                            inset-0
                                            opacity-0
                                            transition-opacity
                                            duration-300
                                            group-hover:opacity-100
                                            bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_70%)]
                                        `}
                                    />

                                    <span
                                        className={`
                                            relative
                                            z-10
                                            flex
                                            items-center
                                            justify-center

                                            ${active
                                                ? "text-cyan-300"
                                                : "text-white/70 group-hover:text-white"
                                            }
                                        `}
                                    >
                                        {conversation.title?.trim()
                                            ? (
                                                <span className="text-sm font-semibold">
                                                    {conversation.title
                                                        .trim()
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </span>
                                            )
                                            : (
                                                <MessageSquare
                                                    size={18}
                                                />
                                            )}
                                    </span>

                                    {active && (
                                        <motion.div
                                            layoutId="activeConversationIndicator"
                                            className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-cyan-300"
                                        />
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="flex h-full min-h-0 flex-col">
                <PremiumSidebarSection
                    title="Recent Chats"
                    count={conversations.length}
                    action={
                        <Clock3
                            size={14}
                            className="text-white/35"
                        />
                    }
                    className="
flex
h-full
min-h-0
flex-col

px-3
pt-4

sm:pt-5
"
                >
                    <div
                        style={{
                            willChange: "scroll-position",
                        }}
                        className="
flex-1
min-h-0

overflow-y-auto
overflow-x-hidden

pb-8
pr-1

[-webkit-overflow-scrolling:touch]

overscroll-contain

scroll-smooth

[transform:translateZ(0)]
"
                    >
                        <div className="space-y-3 sm:space-y-2.5">
                            {conversations.length === 0 ? (
                                <div className="py-8">
                                    <PremiumEmptyState />
                                </div>
                            ) : (
                                conversations.map((conversation) => (
                                    <ConversationItem
                                        key={conversation.id}
                                        id={conversation.id}
                                        active={
                                            activeConversationId ===
                                            conversation.id
                                        }
                                        title={conversation.title}
                                        preview={
                                            conversation.messages
                                                ?.length
                                                ? conversation
                                                    .messages[
                                                    conversation
                                                        .messages
                                                        .length -
                                                    1
                                                ].message
                                                : "New conversation"
                                        }
                                        timestamp=""
                                        editing={
                                            editingConversationId ===
                                            conversation.id
                                        }
                                        onClick={() =>
                                            onSelect(
                                                conversation.id
                                            )
                                        }
                                        onEditingChange={(
                                            editing
                                        ) =>
                                            setEditingConversationId(
                                                editing
                                                    ? conversation.id
                                                    : null
                                            )
                                        }
                                        onRename={(value) => {
                                            onRename(
                                                conversation.id,
                                                value
                                            );
                                            setEditingConversationId(
                                                null
                                            );
                                        }}
                                        onDelete={() =>
                                            handleDelete(
                                                conversation.id
                                            )
                                        }
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </PremiumSidebarSection>
            </div>

            <PremiumDeleteDialog
                open={pendingConversation !== null}
                title={pendingConversation?.title ?? ""}
                onCancel={() =>
                    setPendingDeleteId(null)
                }
                onConfirm={confirmDelete}
            />
        </>
    );
}