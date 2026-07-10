import type {
    ChatSession,
    SessionRepository,
} from "./SessionRepository";

const STORAGE_KEY = "nexus_sessions";

export class LocalSessionRepository
    implements SessionRepository {
    async loadSessions(): Promise<ChatSession[]> {
        if (typeof window === "undefined") {
            return [];
        }

        const saved =
            localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return [];
        }

        try {
            return JSON.parse(saved);
        } catch {
            return [];
        }
    }
    async saveSession(
        session: ChatSession
    ): Promise<void> {
        const sessions =
            await this.loadSessions();

        const index = sessions.findIndex(
            s => s.id === session.id
        );

        if (index >= 0) {
            sessions[index] = session;
        } else {
            sessions.unshift(session);
        }

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(sessions)
        );
    }

    async deleteSession(sessionId: string): Promise<void> {
        const sessions = await this.loadSessions();

        const filtered = sessions.filter(
            session => session.id !== sessionId
        );

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(filtered)
        );
    }

    async clear(): Promise<void> {
        if (typeof window === "undefined") {
            return;
        }

        localStorage.removeItem(STORAGE_KEY);
    }
}