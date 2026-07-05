"use client";

import { useState } from "react";

import SidebarHeader from "./SidebarHeader";
import ConversationList from "./ConversationList";
import SidebarFooter from "./SidebarFooter";

import { useChatSessionContext } from "@/hooks/useChatSessionContext";

export default function Sidebar() {
    const {
        sessions,
        currentSessionId,
        selectSession,
        createSession,
        deleteSession,
        renameSession,
    } = useChatSessionContext();

    const [collapsed, setCollapsed] =
        useState(false);

    return (
        <aside
            className={`
        relative
        flex
        h-screen
        shrink-0
        flex-col

        border-r border-white/5

        bg-gradient-to-b from-[#050914] via-[#05070F] to-[#03040A]

        backdrop-blur-2xl

        shadow-2xl shadow-black/40

        transition-all
        duration-300

        ${collapsed ? "w-[72px]" : "w-[310px]"}
    `}
        >
            {/* Premium Glow Layer */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_60%)]" />
            <SidebarHeader
                collapsed={collapsed}
                onToggle={() =>
                    setCollapsed(
                        !collapsed
                    )
                }
                onNewChat={createSession}
            />

            <div className="flex-1 overflow-hidden">
                <ConversationList
                    conversations={sessions}
                    activeConversationId={currentSessionId}
                    collapsed={collapsed}
                    onSelect={selectSession}
                    onRename={renameSession}
                    onDelete={deleteSession}
                />
            </div>

            <SidebarFooter
                collapsed={collapsed}
            />
        </aside>
    );
}