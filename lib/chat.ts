import type { Message } from "@/types/chat";

/**
 * Create a user message
 */
export function createUserMessage(
    content: string
): Message {
    return {
        id: Date.now(),
        sender: "user",
        message: content,
    };
}

/**
 * Create an assistant message
 */
export function createAssistantMessage(
    content: string
): Message {
    return {
        id: Date.now() + 1,
        sender: "ai",
        message: content,
    };
}