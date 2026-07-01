import type { Conversation } from "@/types/chat";

const CONVERSATIONS_KEY = "nexus-conversations";
const ACTIVE_CONVERSATION_KEY = "nexus-active-conversation";

export function saveConversations(
    conversations: Conversation[]
): void {
    localStorage.setItem(
        CONVERSATIONS_KEY,
        JSON.stringify(conversations)
    );
}

export function loadConversations(): Conversation[] {
    const data = localStorage.getItem(CONVERSATIONS_KEY);

    if (!data) return [];

    try {
        return JSON.parse(data);
    } catch {
        return [];
    }
}

export function saveActiveConversation(
    id: number
): void {
    localStorage.setItem(
        ACTIVE_CONVERSATION_KEY,
        id.toString()
    );
}

export function loadActiveConversation(): number | null {
    const data = localStorage.getItem(
        ACTIVE_CONVERSATION_KEY
    );

    if (!data) return null;

    return Number(data);
}

/* Compatibility aliases */

export const saveActiveConversationId =
    saveActiveConversation;

export const loadActiveConversationId =
    loadActiveConversation;