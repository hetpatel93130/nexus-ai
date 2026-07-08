import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGemini25Flash = createOpenRouterModel({
    id: "openrouter-gemini-25-flash",

    name: "Gemini 2.5 Flash",

    apiModel: "google/gemini-2.5-flash",

    priority: 100,

    vision: true,

    scores: {
        reasoning: 96,
        coding: 94,
        mathematics: 94,
        creativity: 97,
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

export const OpenRouterGemini25Pro = createOpenRouterModel({
    id: "openrouter-gemini-25-pro",

    name: "Gemini 2.5 Pro",

    apiModel: "google/gemini-2.5-pro",

    priority: 99,

    vision: true,

    scores: {
        reasoning: 100,
        coding: 99,
        mathematics: 99,
        creativity: 98,
        vision: 100,
        speed: 92,
        reliability: 100,
        instructionFollowing: 100,
    },

    limits: {
        contextWindow: 2097152,
        maxOutputTokens: 65536,
    },
});

export const OpenRouterGemini20Flash = createOpenRouterModel({
    id: "openrouter-gemini-20-flash",

    name: "Gemini 2.0 Flash",

    apiModel: "google/gemini-2.0-flash-001",

    priority: 95,

    vision: true,

    scores: {
        reasoning: 92,
        coding: 91,
        mathematics: 91,
        creativity: 94,
        vision: 98,
        speed: 100,
        reliability: 98,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 1048576,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterGemini25Flash,
    OpenRouterGemini25Pro,
    OpenRouterGemini20Flash,
];