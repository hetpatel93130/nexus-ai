import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterQwen3 = createOpenRouterModel({
    id: "openrouter-qwen3-235b",

    name: "Qwen 3 235B",

    apiModel: "qwen/qwen3-235b-a22b",

    priority: 98,

    vision: false,

    scores: {
        reasoning: 99,
        coding: 97,
        mathematics: 99,
        creativity: 96,
        vision: 0,
        speed: 92,
        reliability: 98,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterQwenCoder = createOpenRouterModel({
    id: "openrouter-qwen-coder-32b",

    name: "Qwen 2.5 Coder 32B",

    apiModel: "qwen/qwen-2.5-coder-32b-instruct",

    priority: 97,

    vision: false,

    scores: {
        reasoning: 97,
        coding: 100,
        mathematics: 96,
        creativity: 91,
        vision: 0,
        speed: 94,
        reliability: 98,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterQwen25_72B = createOpenRouterModel({
    id: "openrouter-qwen25-72b",

    name: "Qwen 2.5 72B Instruct",

    apiModel: "qwen/qwen-2.5-72b-instruct",

    priority: 95,

    vision: false,

    scores: {
        reasoning: 96,
        coding: 95,
        mathematics: 96,
        creativity: 95,
        vision: 0,
        speed: 95,
        reliability: 98,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterQwen32B = createOpenRouterModel({
    id: "openrouter-qwen3-32b",

    name: "Qwen 3 32B",

    apiModel: "qwen/qwen3-32b",

    priority: 93,

    vision: false,

    scores: {
        reasoning: 93,
        coding: 95,
        mathematics: 93,
        creativity: 94,
        vision: 0,
        speed: 97,
        reliability: 97,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterQwen3,
    OpenRouterQwenCoder,
    OpenRouterQwen25_72B,
    OpenRouterQwen32B,
];