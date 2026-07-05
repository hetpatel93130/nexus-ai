import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterDeepSeekR1 = createOpenRouterModel({
    id: "openrouter-deepseek-r1",
    name: "DeepSeek R1",
    apiModel: "deepseek/deepseek-r1",
    priority: 99,

    scores: {
        reasoning: 100,
        coding: 97,
        mathematics: 100,
        creativity: 93,
        vision: 0,
        speed: 87,
        reliability: 96,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export const OpenRouterDeepSeekV3 = createOpenRouterModel({
    id: "openrouter-deepseek-v3",
    name: "DeepSeek V3",
    apiModel: "deepseek/deepseek-chat",

    priority: 98,

    scores: {
        reasoning: 97,
        coding: 98,
        mathematics: 96,
        creativity: 95,
        vision: 0,
        speed: 95,
        reliability: 96,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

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

export default [
    OpenRouterDeepSeekR1,
    OpenRouterDeepSeekV3,
    OpenRouterQwen3,
];