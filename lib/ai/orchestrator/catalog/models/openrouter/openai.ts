import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGPT41 = createOpenRouterModel({
    id: "openrouter-gpt-41",
    name: "GPT-4.1",
    apiModel: "openai/gpt-4.1",
    priority: 100,
    vision: true,
    scores: {
        reasoning: 98,
        coding: 100,
        mathematics: 97,
        creativity: 97,
        vision: 98,
        speed: 95,
        reliability: 99,
        instructionFollowing: 99,
    },
    limits: {
        contextWindow: 1048576,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterGPT41Mini = createOpenRouterModel({
    id: "openrouter-gpt-41-mini",
    name: "GPT-4.1 Mini",
    apiModel: "openai/gpt-4.1-mini",
    priority: 97,
    vision: true,
    scores: {
        reasoning: 94,
        coding: 95,
        mathematics: 94,
        creativity: 94,
        vision: 96,
        speed: 99,
        reliability: 98,
        instructionFollowing: 97,
    },
    limits: {
        contextWindow: 1048576,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterGPT4o = createOpenRouterModel({
    id: "openrouter-gpt-4o",
    name: "GPT-4o",
    apiModel: "openai/gpt-4o",
    priority: 99,
    vision: true,
    scores: {
        reasoning: 96,
        coding: 97,
        mathematics: 96,
        creativity: 98,
        vision: 99,
        speed: 98,
        reliability: 99,
        instructionFollowing: 98,
    },
    limits: {
        contextWindow: 128000,
        maxOutputTokens: 16384,
    },
});

export const OpenRouterGPT4oMini = createOpenRouterModel({
    id: "openrouter-gpt-4o-mini",
    name: "GPT-4o Mini",
    apiModel: "openai/gpt-4o-mini",
    priority: 94,
    vision: true,
    scores: {
        reasoning: 89,
        coding: 91,
        mathematics: 89,
        creativity: 91,
        vision: 95,
        speed: 100,
        reliability: 97,
        instructionFollowing: 94,
    },
    limits: {
        contextWindow: 128000,
        maxOutputTokens: 16384,
    },
});

export const OpenRouterGPT5Nano = createOpenRouterModel({
    id: "openrouter-gpt-5-nano",
    name: "GPT-5 Nano",
    apiModel: "openai/gpt-5-nano",
    priority: 88,
    vision: false,
    scores: {
        reasoning: 84,
        coding: 87,
        mathematics: 85,
        creativity: 83,
        vision: 0,
        speed: 100,
        reliability: 96,
        instructionFollowing: 90,
    },
    limits: {
        contextWindow: 128000,
        maxOutputTokens: 16384,
    },
});

export default [
    OpenRouterGPT41,
    OpenRouterGPT4o,
    OpenRouterGPT41Mini,
    OpenRouterGPT4oMini,
    OpenRouterGPT5Nano,
];