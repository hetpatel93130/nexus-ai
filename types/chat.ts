export interface Message {
    id: number;
    message: string;
    sender: "user" | "ai";

    status?:
    | "thinking"
    | "complete"
    | "error";
}

export interface Conversation {
    id: number;
    title: string;
    messages: Message[];
}