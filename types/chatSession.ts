import type { Message } from "./chat";

export interface ChatSession {
    id: string;
    title: string;
    messages: Message[];

    createdAt: number;
    updatedAt: number;
}

export interface ChatStorage {
    sessions: ChatSession[];
    activeSessionId: string | null;
}