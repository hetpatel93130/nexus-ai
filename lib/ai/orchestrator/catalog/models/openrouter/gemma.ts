import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGemma312B = createOpenRouterModel({
    id: "openrouter-gemma-3-12b",

    name: "Gemma 3 12B",

    apiModel: "google/gemma-3-12b-it",

    priority: 95,

    vision: true,

    scores: {
        reasoning: 96,
        coding: 90,
        mathematics: 90,
        creativity: 99,
        vision: 90,
        speed: 98,
        reliability: 99,
        instructionFollowing: 100,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterGemma312B,
];