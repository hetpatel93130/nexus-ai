"use client";

import { useState } from "react";

import { motion } from "framer-motion";
import HelpSection from "@/components/help/HelpSection";
import HelpCategoryCard from "@/components/help/HelpCategoryCard";
import SupportButton from "@/components/help/SupportButton";
import type { HelpTopic } from "@/components/help/helpContent";

import {
    CircleHelp,
    Mail,
    Bug,
    Lightbulb,
    Shield,
    FileText,
    Rocket,
} from "lucide-react";
import SidebarHeader from "./SidebarHeader";
import ConversationList from "./ConversationList";
import SidebarFooter from "./SidebarFooter";
import HelpCenterSheet from "@/components/help/HelpCenterSheet";
import HelpInfoSheet from "@/components/help/HelpInfoSheet";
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
    const [helpOpen, setHelpOpen] =
        useState(false);

    const [selectedHelp, setSelectedHelp] =
        useState<HelpTopic | null>(null);

    return (
        <>
            <aside
                className="
        fixed
        inset-y-0
        left-0

        z-[120]

        h-dvh
        w-[88vw]
        max-w-[330px]

        shrink-0
        overflow-visible

        lg:relative
        lg:h-screen
        lg:w-[310px]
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
                        onNewChat={() => {
                            createSession();
                            onClose();
                        }}
                        onOpenSearch={() => {
                            onOpenSearch?.();
                            onClose();
                        }}
                    />



                    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                        <ConversationList
                            conversations={sessions}
                            activeConversationId={currentSessionId}
                            collapsed={false}
                            onSelect={(id) => {
                                selectSession(id);
                            }}
                            onRename={renameSession}
                            onDelete={deleteSession}
                        />
                    </div>

                    <SidebarFooter
                        collapsed={false}
                        onSettings={() =>
                            setSettingsOpen(true)
                        }
                        onHelp={() =>
                            setHelpOpen(true)
                        }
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
            <HelpCenterSheet
                open={helpOpen}
                onClose={() =>
                    setHelpOpen(false)
                }
            >
                <HelpSection title="FAQ">
                    <HelpCategoryCard
                        icon={<CircleHelp size={20} />}
                        title="Frequently Asked Questions"
                        description="Learn how Nexus AI works."
                        onClick={() =>
                            setSelectedHelp("faq")
                        }
                    />
                </HelpSection>

                <HelpSection title="Support">
                    <HelpCategoryCard
                        icon={<Mail size={20} />}
                        title="Contact Support"
                        description="Need help? Reach out to us."
                        onClick={() =>
                            setSelectedHelp("support")
                        }
                    />

                    <HelpCategoryCard
                        icon={<Bug size={20} />}
                        title="Report a Bug"
                        description="Found an issue? Let us know."
                        onClick={() =>
                            setSelectedHelp("bug")
                        }
                    />

                    <HelpCategoryCard
                        icon={<Lightbulb size={20} />}
                        title="Request a Feature"
                        description="Suggest improvements."
                        onClick={() =>
                            setSelectedHelp("feature")
                        }
                    />
                </HelpSection>

                <HelpSection title="Legal">
                    <HelpCategoryCard
                        icon={<Shield size={20} />}
                        title="Privacy Policy"
                        onClick={() =>
                            setSelectedHelp("privacy")
                        }
                    />

                    <HelpCategoryCard
                        icon={<FileText size={20} />}
                        title="Terms of Service"
                        onClick={() =>
                            setSelectedHelp("terms")
                        }
                    />
                </HelpSection>

                <HelpSection title="About">
                    <HelpCategoryCard
                        icon={<Rocket size={20} />}
                        title="Release Notes"
                        description="See what's new in Nexus AI."
                        onClick={() =>
                            setSelectedHelp("release")
                        }
                    />
                </HelpSection>

                <SupportButton
                    onClick={() =>
                        setSelectedHelp("support")
                    }
                />
            </HelpCenterSheet>

            <HelpInfoSheet
                topic={selectedHelp}
                open={selectedHelp !== null}
                onClose={() =>
                    setSelectedHelp(null)
                }
            />
        </>
    );
}