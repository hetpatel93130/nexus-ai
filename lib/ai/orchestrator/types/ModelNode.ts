import { Capability } from "./Capability";
import { Provider } from "./Provider";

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
    inputPerMillion: number | null;
    outputPerMillion: number | null;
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

    requests: number;

    successes: number;

    failures: number;

    consecutiveFailures: number;

    averageLatency: number;

    averageResponseTime: number;
    averageTimeToFirstToken?: number;

    averageTokensPerSecond: number;

    lastFailure?: number;

    lastSuccess?: number;

    lastUsed?: number;

    cooldownUntil?: number;
    halfOpen?: boolean;
    probeInFlight?: boolean;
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
    provider: Provider;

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