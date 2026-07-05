import type { ChatSession } from "@/components/providers/ChatSessionProvider";

class MemoryEngine {
    private sessions: ChatSession[] = [];

    load(initial: ChatSession[]) {
        this.sessions = initial;
    }

    getAll() {
        return this.sessions;
    }

    get(id: string) {
        return this.sessions.find(s => s.id === id) || null;
    }

    create(session: ChatSession) {
        this.sessions.unshift(session);
        return session;
    }

    update(id: string, messages: any[]) {
        this.sessions = this.sessions.map(s =>
            s.id === id ? { ...s, messages } : s
        );
    }

    rename(id: string, title: string) {
        this.sessions = this.sessions.map(s =>
            s.id === id ? { ...s, title } : s
        );
    }

    delete(id: string) {
        this.sessions = this.sessions.filter(s => s.id !== id);
    }
}

export const memoryEngine = new MemoryEngine();