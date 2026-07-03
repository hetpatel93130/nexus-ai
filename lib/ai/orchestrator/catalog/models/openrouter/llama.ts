import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterLlama4Maverick = createOpenRouterModel({
    id: "openrouter-llama-4-maverick",

    name: "Llama 4 Maverick",

    apiModel: "meta-llama/llama-4-maverick",

    priority: 96,

    scores: {
        reasoning: 96,
        coding: 95,
        mathematics: 94,
        creativity: 97,
        vision: 95,
        speed: 91,
        reliability: 96,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 1000000,
        maxOutputTokens: 8192,
    },
});

export const OpenRouterLlama33 = createOpenRouterModel({
    id: "openrouter-llama-3.3-70b",

    name: "Llama 3.3 70B",

    apiModel: "meta-llama/llama-3.3-70b-instruct",

    priority: 95,

    scores: {
        reasoning: 95,
        coding: 95,
        mathematics: 93,
        creativity: 96,
        vision: 0,
        speed: 93,
        reliability: 97,
        instructionFollowing: 96,
    },

    limits: {
        contextWindow: 131072,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterLlama4Maverick,
    OpenRouterLlama33,
];