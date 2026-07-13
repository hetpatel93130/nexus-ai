import type {
    ChatSession,
    ChatStorage,
} from "@/types/chatSession";
import { generateId } from "@/lib/utils/generateId";

const STORAGE_KEY = "nexus-chat-storage";

export function loadStorage(): ChatStorage {
    if (typeof window === "undefined") {
        return {
            sessions: [],
            activeSessionId: null,
        };
    }

    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
        return {
            sessions: [],
            activeSessionId: null,
        };
    }

    try {
        return JSON.parse(raw) as ChatStorage;
    } catch {
        return {
            sessions: [],
            activeSessionId: null,
        };
    }
}

export function saveStorage(
    storage: ChatStorage
) {
    if (typeof window === "undefined") {
        return;
    }

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(storage)
    );
}

export function createSession(): ChatSession {
    const now = Date.now();

    return {
        id: generateId(),
        title: "New Chat",
        messages: [],
        createdAt: now,
        updatedAt: now,
    };
}

export function updateSession(
    storage: ChatStorage,
    session: ChatSession
): ChatStorage {
    return {
        ...storage,

        sessions: storage.sessions.map(s =>
            s.id === session.id ? session : s
        ),
    };
}

export function addSession(
    storage: ChatStorage,
    session: ChatSession
): ChatStorage {
    return {
        sessions: [
            session,
            ...storage.sessions,
        ],

        activeSessionId: session.id,
    };
}

export function renameSession(
    storage: ChatStorage,
    sessionId: string,
    title: string
): ChatStorage {
    return {
        ...storage,

        sessions: storage.sessions.map(s =>
            s.id === sessionId
                ? {
                    ...s,
                    title,
                }
                : s
        ),
    };
}

export function deleteSession(
    storage: ChatStorage,
    sessionId: string
): ChatStorage {
    const sessions =
        storage.sessions.filter(
            s => s.id !== sessionId
        );

    return {
        sessions,

        activeSessionId:
            storage.activeSessionId ===
                sessionId
                ? sessions[0]?.id ?? null
                : storage.activeSessionId,
    };
}

export function setActiveSession(
    storage: ChatStorage,
    sessionId: string
): ChatStorage {
    return {
        ...storage,

        activeSessionId: sessionId,
    };
}