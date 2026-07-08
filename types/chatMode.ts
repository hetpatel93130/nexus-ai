export type ChatMode =
    | "auto"
    | "research"
    | "create"
    | "code"
    | "image"
    | "think"
    | "automate";

export interface ChatModeOption {
    id: ChatMode;

    title: string;

    description: string;
}