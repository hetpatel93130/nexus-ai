export interface Message {
    id: number;
    message: string;
    sender: "user" | "ai";
}

export interface Conversation {
    id: number;
    title: string;
    messages: Message[];
}