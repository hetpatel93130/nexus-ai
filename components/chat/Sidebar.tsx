"use client";

import type { Conversation } from "@/types/chat";

import SidebarHeader from "./SidebarHeader";
import SidebarFooter from "./SidebarFooter";
import ConversationList from "./ConversationList";

interface Props {
    collapsed: boolean;
    onToggle: () => void;

    conversations: Conversation[];
    activeConversationId: number | null;

    onConversationSelect: (id: number) => void;
    onNewChat: () => void;
    onRenameConversation: (id: number, title: string) => void;
    onDeleteConversation: (id: number) => void;
}

export default function Sidebar({
    collapsed,
    onToggle,
    conversations,
    activeConversationId,
    onConversationSelect,
    onNewChat,
    onRenameConversation,
    onDeleteConversation,
}: Props) {
    return (
        <aside
            className={`
                relative
                flex
                h-full
                shrink-0
                flex-col
                border-r
                border-white/10
                bg-[#080A10]/95
                backdrop-blur-2xl
                transition-all
                duration-300
                ${collapsed ? "w-20" : "w-80"}
            `}
        >
            <SidebarHeader
                collapsed={collapsed}
                onToggle={onToggle}
                onNewChat={onNewChat}
            />

            <div className="flex-1 overflow-hidden">
                <ConversationList
                    conversations={conversations}
                    activeConversationId={activeConversationId}
                    collapsed={collapsed}
                    onSelect={onConversationSelect}
                    onRename={onRenameConversation}
                    onDelete={onDeleteConversation}
                />
            </div>

            <SidebarFooter collapsed={collapsed} />
        </aside>
    );
}