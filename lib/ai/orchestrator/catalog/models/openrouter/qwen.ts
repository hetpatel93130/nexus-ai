import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterQwen3 = createOpenRouterModel({
    id: "openrouter-qwen3",
    name: "Qwen 3",
    apiModel: "qwen/qwen3-235b-a22b",
    priority: 97,

    scores: {
        reasoning: 98,
        coding: 96,
        mathematics: 98,
        creativity: 95,
        vision: 0,
        speed: 91,
        reliability: 97,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export const OpenRouterQwenCoder = createOpenRouterModel({
    id: "openrouter-qwen-coder",
    name: "Qwen Coder",
    apiModel: "qwen/qwen-2.5-coder-32b-instruct",
    priority: 96,

    scores: {
        reasoning: 96,
        coding: 100,
        mathematics: 95,
        creativity: 90,
        vision: 0,
        speed: 92,
        reliability: 97,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export const OpenRouterQwen25Instruct = createOpenRouterModel({
    id: "openrouter-qwen25-instruct",
    name: "Qwen 2.5 Instruct",
    apiModel: "qwen/qwen-2.5-72b-instruct",
    priority: 94,

    scores: {
        reasoning: 95,
        coding: 93,
        mathematics: 95,
        creativity: 95,
        vision: 0,
        speed: 94,
        reliability: 97,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterQwen3,
    OpenRouterQwenCoder,
    OpenRouterQwen25Instruct,
];