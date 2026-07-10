"use client";

import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";

import PremiumConversationCard from "./PremiumConversationCard";
import PremiumConversationContent from "./PremiumConversationContent";

export interface PremiumConversation {
    id: string;
    title: string;
    preview?: string;
    timestamp?: string;
    badge?: string;
}

export interface PremiumConversationListProps {
    conversations: PremiumConversation[];

    activeConversationId?: string;

    editingConversationId?: string;

    selectedConversationIds?: string[];

    onConversationClick?: (
        id: string
    ) => void;

    onConversationRename?: (
        id: string,
        title: string
    ) => void;

    onEditingChange?: (
        id: string | null
    ) => void;

    onContextMenu?: (
        id: string,
        event: React.MouseEvent<HTMLDivElement>
    ) => void;

    className?: string;
}

function PremiumConversationList({
    conversations,
    activeConversationId,
    editingConversationId,
    selectedConversationIds = [],
    onConversationClick,
    onConversationRename,
    onEditingChange,
    onContextMenu,
    className,
}: PremiumConversationListProps) {
    return (
        <motion.div
            layout
            className={className}
        >
            <AnimatePresence initial={false}>
                {conversations.map(
                    (conversation) => (
                        <motion.div
                            key={
                                conversation.id
                            }
                            layout
                            initial={{
                                opacity: 0,
                                y: 8,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -8,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                            }}
                            className="mb-2"
                        >
                            <PremiumConversationCard
                                active={
                                    conversation.id ===
                                    activeConversationId
                                }
                                selected={selectedConversationIds.includes(
                                    conversation.id
                                )}
                                onClick={() =>
                                    onConversationClick?.(
                                        conversation.id
                                    )
                                }
                                onContextMenu={(
                                    event
                                ) =>
                                    onContextMenu?.(
                                        conversation.id,
                                        event
                                    )
                                }
                            >
                                <PremiumConversationContent
                                    title={
                                        conversation.title
                                    }
                                    preview={
                                        conversation.preview
                                    }
                                    timestamp={
                                        conversation.timestamp
                                    }
                                    badge={
                                        conversation.badge
                                    }
                                    editing={
                                        editingConversationId ===
                                        conversation.id
                                    }
                                    onRename={(
                                        value
                                    ) =>
                                        onConversationRename?.(
                                            conversation.id,
                                            value
                                        )
                                    }
                                    onEditingChange={(
                                        editing
                                    ) =>
                                        onEditingChange?.(
                                            editing
                                                ? conversation.id
                                                : null
                                        )
                                    }
                                />
                            </PremiumConversationCard>
                        </motion.div>
                    )
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default memo(
    PremiumConversationList
);