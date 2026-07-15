"use client";

import {
    memo,
    useState,
} from "react";

import PremiumConversationActions from "./PremiumConversationActions";
import PremiumConversationCard from "./PremiumConversationCard";
import PremiumConversationContent from "./PremiumConversationContent";

export interface PremiumConversationItemProps {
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

function PremiumConversationItem({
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

}: PremiumConversationItemProps) {
    const [hovered, setHovered] =
        useState(false);

    return (
        <div
            style={{
                willChange: "transform",
            }}

            className={className}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <PremiumConversationCard
                active={active}
                selected={selected}
                onClick={onClick}
                onContextMenu={
                    onContextMenu
                }
            >
                <div
                    className="
        flex
        w-full
        items-center
        gap-2.5

        [transform:translateZ(0)]
    "
                >
                    <PremiumConversationContent
                        title={title}
                        preview={preview}
                        timestamp={
                            timestamp
                        }
                        badge={badge}
                        editing={editing}
                        onRename={
                            onRename
                        }
                        onEditingChange={
                            onEditingChange
                        }
                    />

                    <PremiumConversationActions
                        visible={
                            hovered ||
                            active
                        }
                        editing={
                            editing
                        }
                        onRename={() =>
                            onEditingChange?.(
                                true
                            )
                        }
                        onDelete={
                            onDelete
                        }
                    />
                </div>
            </PremiumConversationCard>
        </div>
    );
}

export default memo(
    PremiumConversationItem
);