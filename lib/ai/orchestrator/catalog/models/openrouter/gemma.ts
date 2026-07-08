import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGemma327B = createOpenRouterModel({
    id: "openrouter-gemma3-27b",

    name: "Gemma 3 27B",

    apiModel: "google/gemma-3-27b-it",

    priority: 92,

    vision: true,

    scores: {
        reasoning: 92,
        coding: 90,
        mathematics: 91,
        creativity: 94,
        vision: 96,
        speed: 95,
        reliability: 96,
        instructionFollowing: 94,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterGemma312B = createOpenRouterModel({
    id: "openrouter-gemma3-12b",

    name: "Gemma 3 12B",

    apiModel: "google/gemma-3-12b-it",

    priority: 88,

    vision: true,

    scores: {
        reasoning: 88,
        coding: 87,
        mathematics: 88,
        creativity: 91,
        vision: 94,
        speed: 98,
        reliability: 95,
        instructionFollowing: 92,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterGemma327B,
    OpenRouterGemma312B,
];