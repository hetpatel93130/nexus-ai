"use client";

import {
    memo,
    useEffect,
    useRef,
    useState,
} from "react";

export interface MobileConversationContentProps {
    title: string;
    preview?: string;
    timestamp?: string;
    badge?: string;

    editing?: boolean;

    onRename?: (
        value: string
    ) => void;

    onEditingChange?: (
        editing: boolean
    ) => void;
}

function MobileConversationContent({
    title,
    preview,
    badge,
    editing = false,
    onRename,
    onEditingChange,
}: MobileConversationContentProps) {
    const inputRef =
        useRef<HTMLInputElement>(null);

    const [value, setValue] =
        useState(title);

    useEffect(() => {
        setValue(title);
    }, [title]);

    useEffect(() => {
        if (editing) {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
    }, [editing]);

    if (editing) {
        return (
            <input
                ref={inputRef}
                value={value}
                onChange={(e) =>
                    setValue(e.target.value)
                }
                onBlur={() => {
                    onRename?.(
                        value.trim() || title
                    );
                    onEditingChange?.(false);
                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        onRename?.(
                            value.trim() || title
                        );
                        onEditingChange?.(false);
                    }

                    if (e.key === "Escape") {
                        setValue(title);
                        onEditingChange?.(false);
                    }
                }}
                className="
w-full

bg-transparent

text-[15px]
sm:text-[16px]

font-semibold

tracking-[-0.015em]

text-white

caret-cyan-300

outline-none
"
            />
        );
    }

    return (
        <div className="min-w-0 flex-1">
            <h3
                className="
truncate

text-[15px]
sm:text-[16px]

font-semibold

tracking-[-0.015em]

text-white
"
            >
                {title}
            </h3>

            {preview && (
                <p
                    className="
mt-1.5

truncate

text-[12px]
sm:text-[13px]

leading-5

text-zinc-400/90
"
                >
                    {preview}
                </p>
            )}

            {badge && (
                <span
                    className="
mt-2.5

inline-flex
items-center

rounded-full

border
border-cyan-400/15

bg-cyan-500/[0.10]

px-2.5
py-1

text-[10px]

font-medium

tracking-wide

text-cyan-300
"
                >
                    {badge}
                </span>
            )}
        </div>
    );
}

export default memo(
    MobileConversationContent
);