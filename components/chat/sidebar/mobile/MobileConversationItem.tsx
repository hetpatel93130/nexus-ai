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

    selected?: boolean;

    editing?: boolean;

    className?: string;

    onClick?: () => void;

    onContextMenu?: (
        event: React.MouseEvent<HTMLDivElement>
    ) => void;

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
    selected = false,
    editing = false,
    className,
    onClick,
    onContextMenu,
    onRename,
    onEditingChange,
    onDelete,
}: MobileConversationItemProps) {
    const [actionsVisible, setActionsVisible] =
        useState(false);

    return (
        <div
            className={`
        transition-transform
        duration-200
        active:scale-[0.985]

        ${className ?? ""}
    `}
            onClick={() => {
                setActionsVisible(false);
                onClick?.();
            }}
        >
            <MobileConversationCard
                active={active}
                selected={selected}
                onClick={onClick}
                onContextMenu={onContextMenu}
            >
                <div
                    className="
        flex
        w-full
        items-center

        gap-3.5

        min-h-[68px]

        py-0.5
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