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
import { generateId } from "@/lib/utils/generateId";
import type { Message } from "@/types/chat";
import { memoryEngine } from "@/lib/memory/MemoryEngine";
import { nextTitle as resolveTitle, restoreTitle } from "@/lib/chat/ConversationTitle";
import type { SessionRepository } from "@/lib/chat/session/SessionRepository";
import { LocalSessionRepository } from "@/lib/chat/session/LocalSessionRepository";
import { DatabaseSessionRepository } from "@/lib/chat/session/DatabaseSessionRepository";
function createId(): string {
    return generateId();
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
    deleteSession: (id: string) => Promise<void>;
    renameSession: (id: string, title: string) => Promise<void>;
    historyError: string;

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
        title: restoreTitle(session.title || "New Chat", Array.isArray(session.messages) ? session.messages : []),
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
        messages: session.messages.map(message=>message.image?.base64?{...message,image:undefined,message:message.message||"Generated image (download from the active chat to keep it)."}:message),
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

    const [historyError,setHistoryError]=useState("");
    // A delayed autosave must never resurrect a deleted conversation.
    const writes=useRef(Promise.resolve());
    const enqueue=useCallback((repository:SessionRepository, action:()=>Promise<void>)=>{
        const pending=writes.current.then(async()=>{
            if(repositoryRef.current!==repository)return;
            await action();
            if(repositoryRef.current===repository)setHistoryError("");
        });
        writes.current=pending.catch(()=>{
            if(repositoryRef.current===repository)setHistoryError("Could not sync chat history. Check your connection or browser storage.");
        });
        return pending;
    },[]);
    const persistSession = useCallback((session:ChatSession)=>{
        const repository=repositoryRef.current;
        if(!repository)return Promise.resolve();
        const snapshot=snapshotSession(session);
        return enqueue(repository,()=>repository.saveSession(snapshot));
    },[enqueue]);

    useEffect(() => {
        if (!repositoryKey) {
            repositoryRef.current = null;

            return;
        }

        const repository =
            repositoryKey === "database"
                ? new DatabaseSessionRepository()
                : new LocalSessionRepository();

        let cancelled = false;

        repositoryRef.current = repository;

        async function loadSessions() {
            // Start only if this is still the active identity after React mounts.
            await Promise.resolve();
            if(cancelled)return;
            setHistoryError("");
            applyCurrentSessionId(null);
            applySessions([]);
            try {
                if (repositoryKey === "database") {
                    const localRepo = new LocalSessionRepository();
                    const guestSessions = await localRepo.loadSessions();

                    if (guestSessions.length > 0) {
                        const dbSessions = await repository.loadSessions();
                        const dbSessionIds = new Set(dbSessions.map(s => s.id));

                        for (const session of guestSessions) {
                            if(cancelled)return;
                            if (!dbSessionIds.has(session.id)) {
                                await repository.saveSession(session);
                            }
                        }

                        if(!cancelled)await localRepo.clear();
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

                    void persistSession(session);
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
            } catch {
                if (cancelled) {
                    return;
                }

               

                const session = createEmptySession();

                applySessions([session]);
                applyCurrentSessionId(session.id);

                setHistoryError("History unavailable. Reload to retry before starting a new conversation.");
            }
        }

        void loadSessions();

        return () => {
            cancelled = true;
            repositoryRef.current=null;
            currentSessionIdRef.current=null;
        };
    }, [
        applyCurrentSessionId,
        applySessions,
        repositoryIdentity,
        repositoryKey,
        persistSession,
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

    const deleteSession = useCallback(async(id:string)=>{
        const repository=repositoryRef.current;
        if(!repository||!memoryEngine.get(id))throw new Error("Conversation unavailable");
        await enqueue(repository,()=>repository.deleteSession(id));
        if(repositoryRef.current!==repository)return;
        memoryEngine.delete(id);
        const remaining=memoryEngine.getAll();
        if(!remaining.length){createSession();return;}
        applySessions(remaining);
        if(currentSessionIdRef.current===id)applyCurrentSessionId(remaining[0].id);
    },[applyCurrentSessionId,applySessions,createSession,enqueue]);

    const renameSession = useCallback(async(id:string,title:string)=>{
        const repository=repositoryRef.current;
        const session=memoryEngine.get(id);
        if(!repository||!session)throw new Error("Conversation unavailable");
        const first = session.messages.find(m => m.sender === "user");
        const messages = session.messages.map(m => m === first ? {...m,titlePinned:true} : m);
        await persistSession({...session,title,messages});
        if(repositoryRef.current!==repository)return;
        memoryEngine.update(id,messages);
        memoryEngine.rename(id,title);
        applySessions(memoryEngine.getAll());
    },[applySessions,persistSession]);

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

            const nextTitle = resolveTitle(currentSession.title, currentSession.messages, newMessages);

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
            sessions: repositoryKey?sessions:[],
            currentSessionId: repositoryKey?currentSessionId:null,
            currentSession: repositoryKey?currentSession:null,
            createSession,
            selectSession,
            deleteSession,
            renameSession,
            historyError,
            updateMessages,
            messages:repositoryKey?messages:EMPTY_MESSAGES,
        }),
        [
            repositoryKey,
            sessions,
            currentSessionId,
            currentSession,
            createSession,
            selectSession,
            deleteSession,
            renameSession,
            historyError,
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
