import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterLlama3370B = createOpenRouterModel({
    id: "openrouter-llama33-70b",

    name: "Llama 3.3 70B",

    apiModel: "meta-llama/llama-3.3-70b-instruct",

    priority: 86,

    vision: false,

    scores: {
        reasoning: 94,
        coding: 94,
        mathematics: 93,
        creativity: 96,
        vision: 0,
        speed: 97,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 131072,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterLlama318B = createOpenRouterModel({
    id: "openrouter-llama31-8b",

    name: "Llama 3.1 8B",

    apiModel: "meta-llama/llama-3.1-8b-instruct",

    priority: 68,

    vision: false,

    scores: {
        reasoning: 85,
        coding: 87,
        mathematics: 85,
        creativity: 90,
        vision: 0,
        speed: 100,
        reliability: 96,
        instructionFollowing: 96,
    },

    limits: {
        contextWindow: 131072,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterLlama3370B,
    OpenRouterLlama318B,
];