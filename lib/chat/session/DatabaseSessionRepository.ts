import type {
    ChatSession,
    SessionRepository,
} from "./SessionRepository";

export class DatabaseSessionRepository
    implements SessionRepository {

    async loadSessions(): Promise<ChatSession[]> {
        const response = await fetch("/api/conversations", {
            method: "GET",
            credentials: "include",
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error("Failed to load conversations.");
        }

        return response.json();
    }

    async saveSession(
        session: ChatSession
    ): Promise<void> {
        const response = await fetch("/api/conversations", {
            method: "POST",
            credentials: "include",
            cache: "no-store",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                conversation: session,
            }),
        });

        if (!response.ok) {
            throw new Error("Failed to save conversation.");
        }
    }

    async deleteSession(
        sessionId: string
    ): Promise<void> {
        const response = await fetch(
            `/api/conversations?id=${sessionId}`,
            {
                method: "DELETE",
                credentials: "include",
                cache: "no-store",
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete conversation.");
        }
    }

    async clear(): Promise<void> {
        const response = await fetch(
            "/api/conversations",
            {
                method: "DELETE",
                credentials: "include",
                cache: "no-store",
            }
        );

        if (!response.ok) {
            throw new Error("Failed to clear conversations.");
        }
    }
}