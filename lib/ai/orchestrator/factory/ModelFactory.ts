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

    const defaultLimits: ModelLimits = {
        /**
         * Safe production defaults.
         * Individual models should override these.
         */

        contextWindow: 1_048_576,

        maxOutputTokens: 65_536,
    };

    const defaultPricing: ModelPricing = {
        inputPerMillion: null,
        outputPerMillion: null,
    };

    const defaultScores: ModelScores = {
        reasoning: 50,
        coding: 50,
        mathematics: 50,
        creativity: 50,
        vision: 0,
        speed: 50,
        reliability: 100,
        instructionFollowing: 50,
    };

    const defaultFeatures: ModelFeatures = {
        streaming: true,

        vision: false,

        functionCalling: false,

        json: false,

        tools: false,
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
            ...defaultScores,
            ...options.scores,
        },

        pricing: {
            ...defaultPricing,
            ...options.pricing,
        },

        limits: {
            ...defaultLimits,
            ...options.limits,
        },

        features: {
            ...defaultFeatures,
            ...options.features,
        },
    };
}