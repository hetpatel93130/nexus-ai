import { Capability } from "./Capability";

export interface ModelScores {
    reasoning: number;
    coding: number;
    mathematics: number;
    creativity: number;
    vision: number;
    speed: number;
    reliability: number;
    instructionFollowing: number;
}

export interface ModelPricing {
    inputPerMillion: number;
    outputPerMillion: number;
}

export interface ModelLimits {
    contextWindow: number;
    maxOutputTokens: number;
}

export interface ModelFeatures {
    streaming: boolean;
    vision: boolean;
    functionCalling: boolean;
    json: boolean;
    tools: boolean;
}

export interface ModelRuntimeState {
    enabled: boolean;

    healthy: boolean;

    latency: number;

    successRate: number;

    lastFailure?: number;

    lastSuccess?: number;
}

export interface ModelNode {
    /**
     * Internal unique id
     * Example:
     * gemini-2.5-flash
     */
    id: string;

    /**
     * Human readable name
     */
    name: string;

    /**
     * Provider id
     * gemini
     * groq
     * openai
     */
    provider: string;

    /**
     * Exact API model name
     */
    apiModel: string;

    /**
     * Selection priority
     */
    priority: number;

    limits: ModelLimits;

    pricing: ModelPricing;

    features: ModelFeatures;

    runtime: ModelRuntimeState;

    capabilities: Capability[];

    scores: ModelScores;
}