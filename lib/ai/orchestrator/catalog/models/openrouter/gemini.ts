import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGemini25Flash = createOpenRouterModel({
    id: "openrouter-gemini-25-flash",

    name: "Gemini 2.5 Flash",

    apiModel: "google/gemini-2.5-flash",

    priority: 98,

    vision: true,

    scores: {
        reasoning: 99,
        coding: 86,
        mathematics: 99,
        creativity: 95,
        vision: 100,
        speed: 100,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 1048576,
        maxOutputTokens: 65536,
    },
});

export default [
    OpenRouterGemini25Flash,
];