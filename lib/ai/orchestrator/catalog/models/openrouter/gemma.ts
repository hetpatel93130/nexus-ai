import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGemma3 = createOpenRouterModel({
    id: "openrouter-gemma-3",

    name: "Gemma 3",

    apiModel: "google/gemma-3-27b-it",

    priority: 90,

    scores: {
        reasoning: 91,
        coding: 89,
        mathematics: 90,
        creativity: 93,
        vision: 95,
        speed: 94,
        reliability: 95,
        instructionFollowing: 92,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterGemma3,
];