"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type { Message } from "@/types/chat";
import { memoryEngine } from "@/lib/memory/MemoryEngine";
import { generateConversationTitle } from "@/lib/chat/ConversationTitle";


export interface ChatSession {
    id: string;
    title: string;
    messages: Message[];
    createdAt: number;
}

interface ChatSessionContextType {
    sessions: ChatSession[];
    currentSessionId: string | null;
    currentSession: ChatSession | null;

    createSession: () => string;
    selectSession: (id: string) => void;
    deleteSession: (id: string) => void;
    renameSession: (id: string, title: string) => void;

    updateMessages: (messages: Message[]) => void;
    messages: Message[];
}

export const ChatSessionContext =
    createContext<ChatSessionContextType | null>(null);

export default function ChatSessionProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [sessions, setSessions] = useState<ChatSession[]>([]);
    const [currentSessionId, setCurrentSessionId] =
        useState<string | null>(null);
    useEffect(() => {
        const saved = localStorage.getItem("nexus_sessions");

        if (saved) {
            try {
                setSessions(JSON.parse(saved));
            } catch {
                setSessions([]);
            }
        }
    }, []);

    const currentSession =
        sessions.find(s => s.id === currentSessionId) ?? null;

    const messages: Message[] = currentSession?.messages ?? [];

    // CREATE SESSION
    const createSession = () => {
        const id = crypto.randomUUID();

        const newSession: ChatSession = {
            id,
            title: "New Chat",
            messages: [],
            createdAt: Date.now(),
        };

        setSessions(prev => [newSession, ...prev]);
        setCurrentSessionId(id);

        return id;
    };

    // SELECT SESSION
    const selectSession = (id: string) => {
        setCurrentSessionId(id);
    };

    // DELETE SESSION
    const deleteSession = (id: string) => {
        setSessions(prev => prev.filter(s => s.id !== id));

        if (currentSessionId === id) {
            setCurrentSessionId(null);
        }
    };

    // RENAME SESSION
    const renameSession = (id: string, title: string) => {
        setSessions(prev =>
            prev.map(s =>
                s.id === id ? { ...s, title } : s
            )
        );
    };

    // UPDATE MESSAGES (CORE FIXED LOGIC)
    const updateMessages = (
        newMessages: Message[]
    ) => {
        if (!currentSessionId) {
            return;
        }

        setSessions(prev =>
            prev.map(session => {
                if (
                    session.id !==
                    currentSessionId
                ) {
                    return session;
                }

                const shouldGenerateTitle =
                    session.title ===
                    "New Chat";

                return {
                    ...session,
                    messages:
                        newMessages,
                    title:
                        shouldGenerateTitle
                            ? generateConversationTitle(
                                newMessages
                            )
                            : session.title,
                };
            })
        );
    };
    // AUTO CREATE FIRST SESSION
    useEffect(() => {
        if (sessions.length === 0) {
            createSession();
        }
    }, []);
    useEffect(() => {
        localStorage.setItem(
            "nexus_sessions",
            JSON.stringify(sessions)
        );
    }, [sessions]);

    return (
        <ChatSessionContext.Provider
            value={{
                sessions,
                currentSessionId,
                currentSession,
                createSession,
                selectSession,
                deleteSession,
                renameSession,
                updateMessages,
                messages,
            }}
        >
            {children}
        </ChatSessionContext.Provider>
    );
}

export function useChatSessionContext() {
    const context = useContext(ChatSessionContext);

    if (!context) {
        throw new Error(
            "useChatSessionContext must be used inside ChatSessionProvider."
        );
    }

    return context;
}