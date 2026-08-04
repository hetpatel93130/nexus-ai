import {
    MemoryDecision,
    MemoryOperation,
    MemoryType,
} from "./types";

export class MemoryExtractor {

    extract(userMessage: string): MemoryDecision {

        const text = userMessage.trim();

        const lower = text.toLowerCase();

        // -------------------------
        // Name
        // -------------------------

        if (lower.startsWith("my name is ")) {
            return {
                operation: MemoryOperation.CREATE,
                reason: "User identity",
                memory: {
                    type: MemoryType.SEMANTIC,
                    key: "name",
                    value: text.substring(11).trim(),
                    confidence: 1,
                    importance: 10,
                },
            };
        }

        // -------------------------
        // Preference
        // -------------------------

        if (
            lower.includes("i like") ||
            lower.includes("i prefer")
        ) {

            return {
                operation: MemoryOperation.CREATE,
                reason: "User preference",
                memory: {
                    type: MemoryType.SEMANTIC,
                    key: "preference",
                    value: text,
                    confidence: 0.9,
                    importance: 8,
                },
            };
        }

        // -------------------------
        // Occupation
        // -------------------------

        if (
            lower.startsWith("i am ") ||
            lower.startsWith("i'm ")
        ) {

            return {
                operation: MemoryOperation.CREATE,
                reason: "User profile",
                memory: {
                    type: MemoryType.SEMANTIC,
                    key: "profile",
                    value: text,
                    confidence: 0.85,
                    importance: 8,
                },
            };
        }

        // -------------------------
        // Forget
        // -------------------------

        if (lower.startsWith("forget ")) {

            return {
                operation: MemoryOperation.DELETE,
                reason: "User requested deletion",
            };
        }

        // -------------------------
        // Default
        // -------------------------

        return {
            operation: MemoryOperation.IGNORE,
            reason: "No durable memory detected",
        };
    }
}

export const memoryExtractor =
    new MemoryExtractor();