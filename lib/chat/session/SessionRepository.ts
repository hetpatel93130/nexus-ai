import type { Message } from "@/types/chat";

export interface ChatSession {
    id: string;
    title: string;
    messages: Message[];
    createdAt: number;
}

export interface SessionRepository {
    loadSessions(): Promise<ChatSession[]>;

    saveSession(
        session: ChatSession
    ): Promise<void>;

    deleteSession(
        sessionId: string
    ): Promise<void>;

    clear(): Promise<void>;
}