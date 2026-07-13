import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterQwenVL72B = createOpenRouterModel({
    id: "openrouter-qwen-vl-72b",

    name: "Qwen 2.5 VL 72B",

    apiModel: "qwen/qwen-2.5-vl-7b-instruct",

    priority: 98,

    vision: true,

    scores: {
        reasoning: 96,
        coding: 93,
        mathematics: 95,
        creativity: 96,
        vision: 100,
        speed: 94,
        reliability: 98,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterQwenVL7B = createOpenRouterModel({
    id: "openrouter-qwen-vl-7b",

    name: "Qwen 2.5 VL 7B",

    apiModel: "qwen/qwen-2.5-vl-7b-instruct",

    priority: 92,

    vision: true,

    scores: {
        reasoning: 88,
        coding: 86,
        mathematics: 87,
        creativity: 90,
        vision: 96,
        speed: 99,
        reliability: 96,
        instructionFollowing: 95,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 16384,
    },
});

export default [
    OpenRouterQwenVL72B,
    OpenRouterQwenVL7B,
];