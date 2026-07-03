export interface Message {
    id: number;

    message: string;

    sender: "user" | "ai";

    status?:
    | "thinking"
    | "streaming"
    | "complete"
    | "error";

    routing?: {
        provider: string;

        model: string;

        apiModel: string;

        score: number;

        latency?: number;

        fallback: boolean;
    };
}

export interface Conversation {
    id: number;

    title: string;

    messages: Message[];
}