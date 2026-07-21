import { Capability } from "./Capability";

export enum TaskType {
    CHAT = "chat",

    CODE = "code",

    REASONING = "reasoning",

    VISION = "vision",

    IMAGE_GENERATION = "image_generation",

    DOCUMENT = "document",

    SEARCH = "search",

    MAPS = "maps",

    TOOL = "tool",

    TRANSLATION = "translation",

    SUMMARIZATION = "summarization",

    CREATIVE = "creative",

    MATH = "math",


}

export interface ImageInput {
    id: string;

    mimeType: string;

    data: string;

    name?: string;

    size?: number;

    width?: number;

    height?: number;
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

    images?: ImageInput[];

    metadata?: Record<string, unknown>;
}