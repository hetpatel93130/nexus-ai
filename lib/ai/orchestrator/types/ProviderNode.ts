export interface ProviderLimits {
    requestsPerMinute?: number;

    tokensPerMinute?: number;

    concurrentRequests?: number;
}

export interface ProviderRuntime {
    enabled: boolean;

    healthy: boolean;

    latency: number;

    successRate: number;

    lastFailure?: number;

    lastSuccess?: number;
}

export interface ProviderNode {
    /**
     * Internal id
     * gemini
     * groq
     * openai
     */
    id: string;

    /**
     * Human readable name
     */
    name: string;

    /**
     * Provider priority
     */
    priority: number;

    /**
     * Whether provider should be considered
     */
    enabled: boolean;

    /**
     * Registered model ids
     */
    models: string[];

    limits: ProviderLimits;

    runtime: ProviderRuntime;
}