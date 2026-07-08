import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterLlama4Maverick = createOpenRouterModel({
    id: "openrouter-llama4-maverick",

    name: "Llama 4 Maverick",

    apiModel: "meta-llama/llama-4-maverick",

    priority: 98,

    vision: true,

    scores: {
        reasoning: 98,
        coding: 97,
        mathematics: 96,
        creativity: 99,
        vision: 98,
        speed: 93,
        reliability: 98,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 1000000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterLlama31405B = createOpenRouterModel({
    id: "openrouter-llama31-405b",

    name: "Llama 3.1 405B",

    apiModel: "meta-llama/llama-3.1-405b-instruct",

    priority: 97,

    vision: false,

    scores: {
        reasoning: 98,
        coding: 98,
        mathematics: 97,
        creativity: 97,
        vision: 0,
        speed: 89,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 131072,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterLlama3370B = createOpenRouterModel({
    id: "openrouter-llama33-70b",

    name: "Llama 3.3 70B",

    apiModel: "meta-llama/llama-3.3-70b-instruct",

    priority: 96,

    vision: false,

    scores: {
        reasoning: 96,
        coding: 97,
        mathematics: 95,
        creativity: 97,
        vision: 0,
        speed: 95,
        reliability: 98,
        instructionFollowing: 98,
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

    priority: 90,

    vision: false,

    scores: {
        reasoning: 90,
        coding: 91,
        mathematics: 89,
        creativity: 92,
        vision: 0,
        speed: 100,
        reliability: 97,
        instructionFollowing: 96,
    },

    limits: {
        contextWindow: 131072,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterLlama4Maverick,
    OpenRouterLlama31405B,
    OpenRouterLlama3370B,
    OpenRouterLlama318B,
];