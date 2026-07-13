"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
} from "react";
import { useSession } from "next-auth/react";

import type { Message } from "@/types/chat";
import { memoryEngine } from "@/lib/memory/MemoryEngine";
import { generateConversationTitle } from "@/lib/chat/ConversationTitle";
import type { SessionRepository } from "@/lib/chat/session/SessionRepository";
import { LocalSessionRepository } from "@/lib/chat/session/LocalSessionRepository";
import { DatabaseSessionRepository } from "@/lib/chat/session/DatabaseSessionRepository";
function createId(): string {
    if (
        typeof globalThis !== "undefined" &&
        globalThis.crypto &&
        typeof globalThis.crypto.randomUUID === "function"
    ) {
        return globalThis.crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 12)}`;
}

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

type RepositoryKey = "local" | "database";

const EMPTY_MESSAGES: Message[] = [];

export const ChatSessionContext =
    createContext<ChatSessionContextType | null>(null);

function createEmptySession(): ChatSession {
    return {
        id: createId(),
        title: "New Chat",
        messages: [],
        createdAt: Date.now(),
    };
}

function normalizeCreatedAt(createdAt: unknown) {
    if (typeof createdAt === "number") {
        return createdAt;
    }

    if (typeof createdAt === "string") {
        const parsed = Date.parse(createdAt);

        if (!Number.isNaN(parsed)) {
            return parsed;
        }
    }

    return Date.now();
}

function normalizeSession(session: ChatSession): ChatSession {
    return {
        id: session.id,
        title: session.title || "New Chat",
        messages: Array.isArray(session.messages)
            ? session.messages
            : [],
        createdAt: normalizeCreatedAt(
            (session as { createdAt?: unknown }).createdAt
        ),
    };
}

function normalizeSessions(
    sessions: ChatSession[]
): ChatSession[] {
    if (!Array.isArray(sessions)) {
        return [];
    }

    return sessions.map(normalizeSession);
}

function shouldPersistMessages(messages: Message[]) {
    return !messages.some(
        message =>
            message.status === "thinking" ||
            message.status === "streaming"
    );
}

function snapshotSession(
    session: ChatSession
): ChatSession {
    return {
        ...session,
        messages: [...session.messages],
    };
}

export default function ChatSessionProvider({
    children,
}: {
    children: ReactNode;
}) {
    const {
        data: authSession,
        status,
    } = useSession();

    const [sessions, setSessions] =
        useState<ChatSession[]>([]);
    const [currentSessionId, setCurrentSessionId] =
        useState<string | null>(null);

    const sessionsRef =
        useRef<ChatSession[]>([]);
    const currentSessionIdRef =
        useRef<string | null>(null);
    const repositoryRef =
        useRef<SessionRepository | null>(null);
    const repositoryKeyRef =
        useRef<RepositoryKey | null>(null);

    const repositoryKey = useMemo<
        RepositoryKey | null
    >(() => {
        if (status === "authenticated") {
            return "database";
        }

        if (status === "unauthenticated") {
            return "local";
        }

        return null;
    }, [status]);

    const repositoryIdentity = useMemo(() => {
        if (repositoryKey === "database") {
            return `database:${authSession?.user?.email ??
                "authenticated"
                }`;
        }

        return repositoryKey;
    }, [
        authSession?.user?.email,
        repositoryKey,
    ]);

    const applySessions = useCallback(
        (nextSessions: ChatSession[]) => {
            sessionsRef.current = nextSessions;
            memoryEngine.load(nextSessions);
            setSessions(nextSessions);
        },
        []
    );

    const applyCurrentSessionId = useCallback(
        (nextSessionId: string | null) => {
            currentSessionIdRef.current =
                nextSessionId;
            setCurrentSessionId(nextSessionId);
        },
        []
    );

    const persistSession = useCallback(
        async (session: ChatSession): Promise<void> => {
            const repository = repositoryRef.current;
            const repositoryKey =
                repositoryKeyRef.current;

            if (!repository || !repositoryKey) {
                return;
            }

            const sessionSnapshot =
                snapshotSession(session);

            try {
                await repository
                    .saveSession(sessionSnapshot);
            } catch (error) {
                if (
                    repositoryKeyRef.current ===
                    repositoryKey
                ) {
                    console.error(
                        "Failed to persist chat session:",
                        error
                    );
                }
                throw error; // Re-throw to propagate for caller to handle
            }
        },
        []
    );

    useEffect(() => {
        if (!repositoryKey) {
            repositoryRef.current = null;
            repositoryKeyRef.current = null;
            applyCurrentSessionId(null);
            applySessions([]);
            return;
        }

        const repository =
            repositoryKey === "database"
                ? new DatabaseSessionRepository()
                : new LocalSessionRepository();

        let cancelled = false;

        repositoryRef.current = repository;
        repositoryKeyRef.current = repositoryKey;

        applyCurrentSessionId(null);
        applySessions([]);

        async function loadSessions() {
            try {
                if (repositoryKey === "database") {
                    const localRepo = new LocalSessionRepository();
                    const guestSessions = await localRepo.loadSessions();

                    if (guestSessions.length > 0) {
                        const dbSessions = await repository.loadSessions();
                        const dbSessionIds = new Set(dbSessions.map(s => s.id));

                        for (const session of guestSessions) {
                            if (!dbSessionIds.has(session.id)) {
                                await repository.saveSession(session);
                            }
                        }

                        await localRepo.clear();
                    }
                }

                const loadedSessions =
                    normalizeSessions(
                        await repository.loadSessions()
                    );

                if (cancelled) {
                    return;
                }

                const loadedSessionIds = new Set(
                    loadedSessions.map(
                        session => session.id
                    )
                );
                const inMemorySessions =
                    sessionsRef.current.filter(
                        session =>
                            !loadedSessionIds.has(
                                session.id
                            )
                    );

                let nextSessions = [
                    ...inMemorySessions,
                    ...loadedSessions,
                ];

                if (nextSessions.length === 0) {
                    const session =
                        createEmptySession();

                    nextSessions = [session];

                    void repository
                        .saveSession(session)
                        .catch(error => {
                            if (
                                repositoryKeyRef.current ===
                                repositoryKey
                            ) {
                                console.error(
                                    "Failed to persist chat session:",
                                    error
                                );
                            }
                        });
                }

                const activeSessionExists =
                    nextSessions.some(
                        session =>
                            session.id ===
                            currentSessionIdRef.current
                    );
                const nextSessionId =
                    activeSessionExists
                        ? currentSessionIdRef.current
                        : nextSessions[0]?.id ?? null;

                applySessions(nextSessions);
                applyCurrentSessionId(nextSessionId);
            } catch (error) {
                if (cancelled) {
                    return;
                }

                console.error(
                    "Failed to load chat sessions:",
                    error
                );

                const session = createEmptySession();

                applySessions([session]);
                applyCurrentSessionId(session.id);

                void repository
                    .saveSession(session)
                    .catch(saveError => {
                        if (
                            repositoryKeyRef.current ===
                            repositoryKey
                        ) {
                            console.error(
                                "Failed to persist chat session:",
                                saveError
                            );
                        }
                    });
            }
        }

        void loadSessions();

        return () => {
            cancelled = true;
        };
    }, [
        applyCurrentSessionId,
        applySessions,
        repositoryIdentity,
        repositoryKey,
    ]);

    const currentSession = useMemo(
        () =>
            sessions.find(
                session =>
                    session.id === currentSessionId
            ) ?? null,
        [currentSessionId, sessions]
    );

    const messages: Message[] =
        currentSession?.messages ?? EMPTY_MESSAGES;

    const createSession = useCallback(() => {
        const newSession = createEmptySession();
        memoryEngine.create(newSession);

        applySessions(memoryEngine.getAll());
        applyCurrentSessionId(newSession.id);
        persistSession(newSession);

        return newSession.id;
    }, [
        applyCurrentSessionId,
        applySessions,
        persistSession,
    ]);

    const selectSession = useCallback(
        (id: string) => {
            applyCurrentSessionId(id);
        },
        [applyCurrentSessionId]
    );

    const deleteSession = useCallback(
        (id: string) => {
            memoryEngine.delete(id);

            const repository = repositoryRef.current;
            const repositoryKey = repositoryKeyRef.current;

            let newSessionCreated = false;
            let newSessionId: string | null = null;
            let nextSessions = memoryEngine.getAll();

            if (nextSessions.length === 0) {
                const newSession = createEmptySession();
                memoryEngine.create(newSession);
                nextSessions = memoryEngine.getAll();
                newSessionCreated = true;
                newSessionId = newSession.id;
            }

            applySessions(nextSessions);

            if (
                currentSessionIdRef.current === id ||
                currentSessionIdRef.current === null
            ) {
                const nextActiveId = newSessionCreated
                    ? newSessionId
                    : (nextSessions[0]?.id ?? null);
                applyCurrentSessionId(nextActiveId);
            }

            if (!repository || !repositoryKey) {
                return;
            }

            if (newSessionCreated && nextSessions[0]) {
                void repository
                    .saveSession(nextSessions[0])
                    .catch(error => {
                        if (
                            repositoryKeyRef.current ===
                            repositoryKey
                        ) {
                            console.error(
                                "Failed to persist chat session:",
                                error
                            );
                        }
                    });
            }

            void repository
                .deleteSession(id)
                .catch(error => {
                    if (
                        repositoryKeyRef.current ===
                        repositoryKey
                    ) {
                        console.error(
                            "Failed to delete chat session:",
                            error
                        );
                    }
                });
        },
        [applyCurrentSessionId, applySessions]
    );

    const renameSession = useCallback(
        (id: string, title: string) => {
            memoryEngine.rename(id, title);

            const renamedSession = memoryEngine.get(id);

            applySessions(memoryEngine.getAll());

            if (renamedSession) {
                persistSession(renamedSession);
            }
        },
        [applySessions, persistSession]
    );

    const updateMessages = useCallback(
        (newMessages: Message[]) => {
            const activeSessionId =
                currentSessionIdRef.current;

            if (!activeSessionId) {
                return;
            }

            const currentSession = memoryEngine.get(activeSessionId);

            if (!currentSession) {
                return;
            }

            const shouldGenerateTitle =
                currentSession.title === "New Chat";

            const nextTitle = shouldGenerateTitle
                ? generateConversationTitle(newMessages)
                : currentSession.title;

            memoryEngine.update(activeSessionId, newMessages);
            memoryEngine.rename(activeSessionId, nextTitle);

            const updatedSession = memoryEngine.get(activeSessionId);

            if (!updatedSession) {
                return;
            }

            applySessions(memoryEngine.getAll());

            if (
                shouldPersistMessages(newMessages)
            ) {
                persistSession(updatedSession);
            }
        },
        [applySessions, persistSession]
    );

    const value = useMemo(
        () => ({
            sessions,
            currentSessionId,
            currentSession,
            createSession,
            selectSession,
            deleteSession,
            renameSession,
            updateMessages,
            messages,
        }),
        [
            sessions,
            currentSessionId,
            currentSession,
            createSession,
            selectSession,
            deleteSession,
            renameSession,
            updateMessages,
            messages,
        ]
    );

    return (
        <ChatSessionContext.Provider
            value={value}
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
