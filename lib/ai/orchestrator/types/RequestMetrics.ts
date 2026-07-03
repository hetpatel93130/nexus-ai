export interface RequestMetrics {

    latency: number;

    promptTokens?: number;

    completionTokens?: number;

    totalTokens?: number;

    cost?: number;

    retryCount?: number;

    streamed?: boolean;
}