import type {
    ModelFeatures,
    ModelLimits,
    ModelNode,
    ModelPricing,
    ModelRuntimeState,
    ModelScores,
} from "../types/ModelNode";

import { Capability } from "../types/Capability";
import { Provider } from "../types/Provider";

export interface CreateModelOptions {
    id: string;

    name: string;

    provider: Provider;

    apiModel: string;

    priority?: number;

    capabilities?: Capability[];

    scores?: Partial<ModelScores>;

    pricing?: Partial<ModelPricing>;

    limits?: Partial<ModelLimits>;

    features?: Partial<ModelFeatures>;
}

export function createModel(
    options: CreateModelOptions
): ModelNode {
    const runtime: ModelRuntimeState = {
        enabled: true,

        healthy: true,

        latency: 0,

        successRate: 100,

        requests: 0,

        successes: 0,

        failures: 0,

        consecutiveFailures: 0,

        averageLatency: 0,

        averageResponseTime: 0,

        averageTokensPerSecond: 0,
    };

    return {
        id: options.id,

        name: options.name,

        provider: options.provider,

        apiModel: options.apiModel,

        priority: options.priority ?? 0,

        runtime,

        capabilities:
            options.capabilities ?? [],

        scores: {
            reasoning: 50,
            coding: 50,
            mathematics: 50,
            creativity: 50,
            vision: 0,
            speed: 50,
            reliability: 100,
            instructionFollowing: 50,
            ...options.scores,
        },

        pricing: {
            inputPerMillion: 0,
            outputPerMillion: 0,
            ...options.pricing,
        },

        limits: {
            contextWindow: 0,
            maxOutputTokens: 0,
            ...options.limits,
        },

        features: {
            streaming: true,
            vision: false,
            functionCalling: false,
            json: false,
            tools: false,
            ...options.features,
        },
    };
}