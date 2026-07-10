"use client";

import { useState } from "react";

import { motion } from "framer-motion";

import SidebarHeader from "./SidebarHeader";
import ConversationList from "./ConversationList";
import SidebarFooter from "./SidebarFooter";

import {
    AccountModal,
    AboutModal,
    SettingsModal,
} from "@/components/settings";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";

interface SidebarProps {
    onOpenSearch?: () => void;
    onClose: () => void;
}

export default function Sidebar({
    onOpenSearch,
    onClose,
}: SidebarProps) {
    const {
        sessions,
        currentSessionId,
        selectSession,
        createSession,
        deleteSession,
        renameSession,
    } = useChatSessionContext();

    const [settingsOpen, setSettingsOpen] =
        useState(false);

    const [accountOpen, setAccountOpen] =
        useState(false);

    const [aboutOpen, setAboutOpen] =
        useState(false);

    return (
        <>
            <aside
                className="
                    relative
                    h-screen
                    w-[310px]
                    shrink-0
                    overflow-visible
                "
            >
                <motion.div
                    initial={false}
                    className="
                        relative
                        flex
                        h-full
                        flex-col
                        overflow-hidden

                        border-r
                        border-white/5

                        bg-gradient-to-b
                        from-[#050914]
                        via-[#05070F]
                        to-[#03040A]

                        backdrop-blur-2xl

                        shadow-2xl
                        shadow-black/40
                    "
                >
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_60%)]" />

                    <SidebarHeader
                        collapsed={false}
                        onToggle={onClose}
                        onNewChat={createSession}
                        onOpenSearch={onOpenSearch}
                    />

                    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                        <ConversationList
                            conversations={sessions}
                            activeConversationId={
                                currentSessionId
                            }
                            collapsed={false}
                            onSelect={selectSession}
                            onRename={renameSession}
                            onDelete={deleteSession}
                        />
                    </div>

                    <SidebarFooter
                        collapsed={false}
                        onSettings={() =>
                            setSettingsOpen(true)
                        }
                        onHelp={() => {
                            // Help Modal (next step)
                        }}
                    />
                </motion.div>
            </aside>

            <SettingsModal
                open={settingsOpen}
                onClose={() =>
                    setSettingsOpen(false)
                }
                onAccount={() => {
                    setSettingsOpen(false);
                    setAccountOpen(true);
                }}
                onAbout={() => {
                    setSettingsOpen(false);
                    setAboutOpen(true);
                }}
            />

            <AccountModal
                open={accountOpen}
                onClose={() =>
                    setAccountOpen(false)
                }
                onGoogle={() => {
                    // Google Sign-In
                }}
                onApple={() => {
                    // Apple Sign-In
                }}
            />

            <AboutModal
                open={aboutOpen}
                onClose={() =>
                    setAboutOpen(false)
                }
                onReleaseNotes={() => { }}
                onPrivacy={() => { }}
                onTerms={() => { }}
                onLicenses={() => { }}
            />
        </>
    );
}