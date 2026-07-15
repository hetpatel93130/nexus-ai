import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterQwenCoder = createOpenRouterModel({
    id: "openrouter-qwen-coder-32b",

    name: "Qwen 2.5 Coder 32B",

    apiModel: "qwen/qwen-2.5-coder-32b-instruct",

    priority: 90,

    vision: false,

    scores: {
        reasoning: 95,
        coding: 99,
        mathematics: 95,
        creativity: 89,
        vision: 0,
        speed: 97,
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

    priority: 92,

    vision: false,

    scores: {
        reasoning: 96,
        coding: 94,
        mathematics: 95,
        creativity: 99,
        vision: 0,
        speed: 96,
        reliability: 99,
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

    priority: 84,

    vision: false,

    scores: {
        reasoning: 92,
        coding: 94,
        mathematics: 92,
        creativity: 95,
        vision: 0,
        speed: 99,
        reliability: 97,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterQwenCoder,
    OpenRouterQwen25_72B,
    OpenRouterQwen32B,
];