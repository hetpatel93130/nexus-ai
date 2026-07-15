"use client";

import {
    memo,
    useState,
} from "react";

import MobileConversationCard from "./MobileConversationCard";
import MobileConversationContent from "./MobileConversationContent";
import MobileConversationActions from "./MobileConversationActions";

export interface MobileConversationItemProps {
    id: string;

    title: string;

    preview?: string;

    timestamp?: string;

    badge?: string;

    active?: boolean;

    editing?: boolean;

    className?: string;

    onClick?: () => void;

    onRename?: (
        value: string
    ) => void;

    onEditingChange?: (
        editing: boolean
    ) => void;

    onDelete?: () => void;
}

function MobileConversationItem({
    title,
    preview,
    timestamp,
    badge,
    active = false,
    editing = false,
    className,
    onClick,
    onRename,
    onEditingChange,
    onDelete,
}: MobileConversationItemProps) {
    const [menuOpen, setMenuOpen] =
        useState(false);

    return (
        <div className={className}>
            <MobileConversationCard
                active={active}
                onClick={onClick}
            >
                <div
                    className="
flex

w-full

items-center

gap-3
"
                >
                    <MobileConversationContent
                        title={title}
                        preview={preview}
                        timestamp={timestamp}
                        badge={badge}
                        editing={editing}
                        onRename={onRename}
                        onEditingChange={
                            onEditingChange
                        }
                    />

                    <MobileConversationActions
                        editing={editing}
                        onRename={() =>
                            onEditingChange?.(true)
                        }
                        onDelete={onDelete}
                    />
                </div>
            </MobileConversationCard>
        </div>
    );
}

export default memo(
    MobileConversationItem
);