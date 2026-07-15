"use client";

import { memo } from "react";
import { Pencil, Trash2 } from "lucide-react";

export interface MobileConversationActionsProps {
    editing?: boolean;
    onRename?: () => void;
    onDelete?: () => void;
}

function MobileConversationActions({
    editing = false,
    onRename,
    onDelete,
}: MobileConversationActionsProps) {
    if (editing) return null;

    return (
        <div
            className="
flex
items-center
gap-1.5
ml-2.5
shrink-0
"
        >
            {/* Rename */}

            <button
                data-ignore-card-click
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onRename?.();
                }}
                className="
flex

h-10
w-10

items-center
justify-center

rounded-2xl

border
border-transparent

text-zinc-400

transition-all
duration-200

active:scale-[0.94]

hover:border-white/10
hover:bg-white/[0.05]
hover:text-white
"
            >
                <Pencil
                    size={16}
                    strokeWidth={2.2}
                />
            </button>

            {/* Delete */}

            <button
                data-ignore-card-click
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onDelete?.();
                }}
                className="
flex

h-10
w-10

items-center
justify-center

rounded-2xl

border
border-transparent

text-zinc-400

transition-all
duration-200

active:scale-[0.94]

hover:border-red-500/20
hover:bg-red-500/10
hover:text-red-300
"
            >
                <Trash2
                    size={16}
                    strokeWidth={2.2}
                />
            </button>
        </div>
    );
}

export default memo(
    MobileConversationActions
);