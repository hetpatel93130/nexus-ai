"use client";

import {
    useCallback,
    useState,
} from "react";

import { Clock3 } from "lucide-react";

import MobileConversationItem from "./MobileConversationItem";
import MobileDeleteSheet from "./MobileDeleteSheet";
import PremiumEmptyState from "@/components/sidebar/premium/PremiumEmptyState";

import type { ChatSession } from "@/types/chat";

interface Props {
    conversations: ChatSession[];

    activeConversationId: string | null;

    onSelect: (id: string) => void;

    onRename: (
        id: string,
        title: string
    ) => void;

    onDelete: (
        id: string
    ) => void;
}

export default function MobileConversationList({
    conversations,
    activeConversationId,
    onSelect,
    onRename,
    onDelete,
}: Props) {
    const [
        editingConversationId,
        setEditingConversationId,
    ] = useState<string | null>(
        null
    );

    const [
        pendingConversation,
        setPendingConversation,
    ] = useState<ChatSession | null>(
        null
    );



    const handleDelete =
        useCallback(
            (conversation: ChatSession) => {
                setPendingConversation(
                    conversation
                );
            },
            []
        );

    const confirmDelete =
        useCallback(() => {
            if (!pendingConversation)
                return;

            onDelete(
                pendingConversation.id
            );

            setPendingConversation(
                null
            );
        }, [
            pendingConversation,
            onDelete,
        ]);

    return (
        <>
            <div className="flex h-full min-h-0 flex-col">
                {/* Section Header */}

                <div
                    className="
flex
items-center
justify-between

px-5
pb-3
pt-4
"
                >
                    <div className="flex items-center gap-2">
                        <span
                            className="
text-[11px]

font-semibold

uppercase

tracking-[0.18em]

text-white/35
"
                        >
                            Recent Chats
                        </span>

                        <span
                            className="
rounded-full

border
border-white/10

bg-white/[0.04]

px-2
py-0.5

text-[10px]

text-white/45
"
                        >
                            {
                                conversations.length
                            }
                        </span>
                    </div>

                    <Clock3
                        size={14}
                        className="text-white/35"
                    />
                </div>

                {/* List */}

                <div
                    className="
flex-1

overflow-y-auto

px-4
pb-32

space-y-3

[-webkit-overflow-scrolling:touch]

overscroll-contain
"
                >
                    {conversations.length ===
                        0 ? (
                        <PremiumEmptyState />
                    ) : (
                        conversations.map(
                            (
                                conversation
                            ) => (
                                <MobileConversationItem
                                    key={
                                        conversation.id
                                    }
                                    id={
                                        conversation.id
                                    }
                                    active={
                                        activeConversationId ===
                                        conversation.id
                                    }
                                    title={
                                        conversation.title
                                    }
                                    preview={
                                        conversation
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
                                    onRename={(
                                        value
                                    ) => {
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
                                            conversation
                                        )
                                    }
                                />
                            )
                        )
                    )}
                </div>
            </div>

            <MobileDeleteSheet
                open={pendingConversation !== null}
                title={pendingConversation?.title ?? ""}
                onCancel={() => {
                    setPendingConversation(null);
                }}
                onConfirm={confirmDelete}
            />
        </>
    );
}