import { Capability } from "./Capability";

export enum TaskType {
    CHAT = "chat",

    CODE = "code",

    REASONING = "reasoning",

    VISION = "vision",

    DOCUMENT = "document",

    SEARCH = "search",

    TOOL = "tool",

    TRANSLATION = "translation",

    SUMMARIZATION = "summarization",

    CREATIVE = "creative",

    MATH = "math",
}

export interface Task {
    prompt: string;

    type: TaskType;

    capabilities: Capability[];

    estimatedTokens: number;

    requiresStreaming: boolean;

    requiresVision: boolean;

    requiresJson: boolean;

    requiresTools: boolean;
}