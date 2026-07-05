import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterLlama4Maverick = createOpenRouterModel({
    id: "openrouter-llama-4-maverick",
    name: "Llama 4 Maverick",
    apiModel: "meta-llama/llama-4-maverick",
    priority: 97,

    scores: {
        reasoning: 97,
        coding: 96,
        mathematics: 95,
        creativity: 98,
        vision: 97,
        speed: 92,
        reliability: 97,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 1_000_000,
        maxOutputTokens: 8192,
    },
});

export const OpenRouterLlama33 = createOpenRouterModel({
    id: "openrouter-llama-3.3-70b",
    name: "Llama 3.3 70B",
    apiModel: "meta-llama/llama-3.3-70b-instruct",
    priority: 96,

    scores: {
        reasoning: 96,
        coding: 96,
        mathematics: 94,
        creativity: 97,
        vision: 0,
        speed: 94,
        reliability: 98,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 131072,
        maxOutputTokens: 8192,
    },
});

export const OpenRouterLlama318B = createOpenRouterModel({
    id: "openrouter-llama-3.1-8b",
    name: "Llama 3.1 8B",
    apiModel: "meta-llama/llama-3.1-8b-instruct",
    priority: 90,

    scores: {
        reasoning: 90,
        coding: 90,
        mathematics: 89,
        creativity: 92,
        vision: 0,
        speed: 99,
        reliability: 96,
        instructionFollowing: 95,
    },

    limits: {
        contextWindow: 131072,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterLlama4Maverick,
    OpenRouterLlama33,
    OpenRouterLlama318B,
];