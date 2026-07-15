import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterKimiK2 = createOpenRouterModel({
    id: "openrouter-kimi-k2",

    name: "Kimi K2",

    apiModel: "moonshotai/kimi-k2",

    priority: 93,

    vision: false,

    scores: {
        reasoning: 96,
        coding: 88,
        mathematics: 94,
        creativity: 100,
        vision: 0,
        speed: 95,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterKimiDev72B = createOpenRouterModel({
    id: "openrouter-kimi-dev-72b",

    name: "Kimi Dev 72B",

    apiModel: "moonshotai/kimi-dev-72b",

    priority: 87,

    vision: false,

    scores: {
        reasoning: 94,
        coding: 96,
        mathematics: 93,
        creativity: 91,
        vision: 0,
        speed: 98,
        reliability: 98,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterKimiK2,
    OpenRouterKimiDev72B,
];