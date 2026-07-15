"use client";

import { memo } from "react";

import { Clock3 } from "lucide-react";

import type { ChatSession } from "@/types/chat";

interface MobileSearchResultsProps {
    conversations: ChatSession[];
    query: string;
    onSelect: (id: string) => void;
}

function MobileSearchResults({
    conversations,
    query,
    onSelect,
}: MobileSearchResultsProps) {
    const filtered = conversations.filter(
        (conversation) => {
            const q = query
                .trim()
                .toLowerCase();

            if (!q) return true;

            if (
                conversation.title
                    .toLowerCase()
                    .includes(q)
            ) {
                return true;
            }

            return conversation.messages?.some(
                (message) =>
                    message.message
                        ?.toLowerCase()
                        .includes(q)
            );
        }
    );

    if (filtered.length === 0) {
        return null;
    }

    return (
        <div
            className="
flex-1

overflow-y-auto

px-5
pb-8

space-y-2

[-webkit-overflow-scrolling:touch]
"
        >
            {filtered.map((conversation) => (
                <button
                    key={conversation.id}
                    type="button"
                    onClick={() =>
                        onSelect(
                            conversation.id
                        )
                    }
                    className="
group

flex
w-full

items-start
gap-3

rounded-2xl

border
border-white/8

bg-white/[0.035]

p-4

text-left

transition-all
duration-200

hover:border-cyan-400/20
hover:bg-white/[0.05]
"
                >
                    <div
                        className="
mt-0.5

rounded-xl

bg-cyan-500/10

p-2

text-cyan-300
"
                    >
                        <Clock3 size={15} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3
                            className="
truncate

text-sm

font-semibold

text-white
"
                        >
                            {conversation.title}
                        </h3>

                        <p
                            className="
mt-1

truncate

text-xs

text-white/45
"
                        >
                            {conversation
                                .messages?.length
                                ? conversation.messages[
                                    conversation
                                        .messages
                                        .length -
                                    1
                                ].message
                                : "New conversation"}
                        </p>
                    </div>
                </button>
            ))}
        </div>
    );
}

export default memo(
    MobileSearchResults
);