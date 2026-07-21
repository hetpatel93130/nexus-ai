export interface ChatAttachment {
    id: string;

    name: string;

    type: string;

    size: number;

    url: string;

    file: File;
}
export interface MessageSource {
    title: string;

    url: string;

    content?: string;

    score?: number;
}
export interface MessageMap {
    type: "directions" | "place";
    url: string;
    origin?: string;
    destination?: string;
    placeName?: string;
}

export interface Message {
    id: number;

    message: string;

    sender: "user" | "ai";

    attachments?: ChatAttachment[];

    image?: {
        url?: string;
        base64?: string;
        revisedPrompt?: string;
    };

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

        sources?: MessageSource[];

        maps?: MessageMap;
    };
}

export interface ChatSession {
    id: string;

    title: string;

    messages: Message[];

    createdAt: number;
}

export interface Conversation {
    id: number;

    title: string;

    messages: Message[];
}