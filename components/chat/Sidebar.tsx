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
                flex flex-col h-full
                border-r border-white/10
                bg-[#070A12]
                transition-all
                ${collapsed ? "w-20" : "w-72"}
            `}
        >
            <SidebarHeader
                collapsed={collapsed}
                onToggle={onToggle}
                onNewChat={onNewChat}
            />

            <ConversationList
                conversations={conversations}
                activeConversationId={activeConversationId}
                collapsed={collapsed}
                onSelect={onConversationSelect}
                onRename={onRenameConversation}
                onDelete={onDeleteConversation}
            />

            <SidebarFooter collapsed={collapsed} />
        </aside>
    );
}