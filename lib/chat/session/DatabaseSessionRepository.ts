import type {
    ChatSession,
    SessionRepository,
} from "./SessionRepository";

export class DatabaseSessionRepository
    implements SessionRepository {
    async loadSessions(): Promise<ChatSession[]> {
        const response = await fetch(
            "/api/conversations",
            {
                method: "GET",
                credentials: "include",
            }
        );

        if (!response.ok) {
            return [];
        }

        return response.json();
    }

    async saveSession(
        session: ChatSession
    ): Promise<void> {
        const existing = await this.loadSessions();

        const exists = existing.some(
            s => s.id === session.id
        );

        await fetch("/api/conversations", {
            method: exists ? "PATCH" : "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                conversation: session,
            }),
        });
    }

    async deleteSession(
        sessionId: string
    ): Promise<void> {
        await fetch(
            `/api/conversations?id=${sessionId}`,
            {
                method: "DELETE",
                credentials: "include",
            }
        );
    }

    async clear(): Promise<void> {
        await fetch(
            "/api/conversations",
            {
                method: "DELETE",
                credentials: "include",
            }
        );
    }
}