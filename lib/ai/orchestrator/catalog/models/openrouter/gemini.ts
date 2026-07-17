import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGemini25Flash = createOpenRouterModel({
    id: "openrouter-gemini-25-flash",

    name: "Gemini 2.5 Flash",

    apiModel: "google/gemini-2.5-flash",

    priority: 100,

    vision: true,

    scores: {
        reasoning: 96,
        coding: 91,
        mathematics: 97,
        creativity: 94,
        vision: 100,
        speed: 100,
        reliability: 99,
        instructionFollowing: 100,
    },

    limits: {
        contextWindow: 1048576,
        maxOutputTokens: 65536,
    },
});

export default [
    OpenRouterGemini25Flash,
];