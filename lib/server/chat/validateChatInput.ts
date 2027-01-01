/** Public requests may supply conversation data, never privileged system/developer messages. */
export function validateChatInput(messages: unknown, location?: unknown): string | null {
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 200) {
        return "Expected 1–200 conversation messages.";
    }
    let total = 0;
    let userMessage = false;
    for (const item of messages) {
        if (!item || typeof item !== "object" ||
            (item.role !== "user" && item.role !== "assistant") ||
            typeof item.content !== "string") {
            return "Invalid conversation message or role.";
        }
        total += item.content.length;
        if (item.role === "user" && item.content.trim()) userMessage = true;
        if (total > 200000) return "Conversation is too large.";
    }
    if (!userMessage) return "A user message is required.";
    if (location !== undefined && location !== null) {
        if (typeof location !== "object") return "Invalid location.";
        const { latitude, longitude } = location as { latitude?: number; longitude?: number };
        if (typeof latitude !== "number" || !Number.isFinite(latitude) || Math.abs(latitude) > 90 ||
            typeof longitude !== "number" || !Number.isFinite(longitude) || Math.abs(longitude) > 180) {
            return "Invalid location.";
        }
    }
    return null;
}
