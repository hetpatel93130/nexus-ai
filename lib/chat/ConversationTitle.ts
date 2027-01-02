import type { Message } from "@/types/chat";


const STOP_WORDS = new Set([
    "hi",
    "hello",
    "hey",
    "yo",
    "thanks",
    "thank you",
    "ok",
    "okay",
    "test",
    "testing",
    "new chat",
]);

const MAX_LENGTH = 42;

function normalize(text: string) {
    return text
        .replace(/\s+/g, " ")
        .replace(/[^\p{L}\p{M}\p{N}\s+*/=×÷^().%-]/gu, "")
        .trim();
}

function toTitleCase(text: string) {
    return text.replace(
        /\w\S*/g,
        word =>
            word.charAt(0).toUpperCase() +
            word.slice(1).toLowerCase()
    );
}

export function generateConversationTitle(
    messages: Message[]
): string {
    const firstUserMessage = messages.find(
        message => message.sender === "user"
    );

    if (!firstUserMessage) {
        return "New Chat";
    }

    let text = normalize(firstUserMessage.message);

    if (!text) {
        return "New Chat";
    }

    if (
        STOP_WORDS.has(
            text.toLowerCase()
        )
    ) {
        return "New Chat";
    }

    if (text.length > MAX_LENGTH) {
        text =
            text.slice(0, MAX_LENGTH) +
            "...";
    }

    return toTitleCase(text);
}