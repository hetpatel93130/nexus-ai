import { Capability } from "./Capability";

export enum TaskType {
    CHAT = "chat",

    CODE = "code",

    MATH = "math",

    REASONING = "reasoning",

    CREATIVE = "creative",

    VISION = "vision",

    IMAGE_GENERATION = "image_generation",

    DOCUMENT = "document",

    SUMMARIZATION = "summarization",

    TRANSLATION = "translation",

    SEARCH = "search",

    MAPS = "maps",
}

export interface WeatherTaskMetadata {
    location: string;
    date?: string;
}

export interface TaskMetadata {
    weather?: WeatherTaskMetadata;
}

export interface Task {
    prompt: string;

    type: TaskType;

    intents?: TaskType[];
    confidence?: number;
    complexity?: "simple" | "standard" | "complex";
    risk?: "normal" | "high";
    needsLiveSearch?: boolean;

    capabilities: Capability[];

    estimatedTokens: number;

    estimatedOutputTokens?: number;

    requiresStreaming: boolean;

    requiresVision: boolean;

    requiresJson: boolean;

    requiresTools: boolean;

    metadata?: TaskMetadata;
}