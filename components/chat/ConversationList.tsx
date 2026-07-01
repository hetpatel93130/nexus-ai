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
        <div className="flex flex-col gap-1 p-2 overflow-y-auto">
            {conversations.map((conv) => (
                <button
                    key={conv.id}
                    onClick={() => onSelect(conv.id)}
                    className={`
                        text-left
                        px-3 py-2
                        rounded-lg
                        text-sm
                        transition
                        truncate
                        ${activeConversationId === conv.id
                            ? "bg-white/10 text-white"
                            : "text-white/70 hover:bg-white/5"}
                    `}
                >
                    {collapsed ? "💬" : conv.title}
                </button>
            ))}
        </div>
    );
}