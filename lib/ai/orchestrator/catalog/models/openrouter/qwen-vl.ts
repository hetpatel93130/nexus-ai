import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterQwenVL7B = createOpenRouterModel({
    id: "openrouter-qwen-vl-7b",

    name: "Qwen 2.5 VL 7B",

    apiModel: "qwen/qwen-2.5-vl-7b-instruct",

    priority: 82,

    vision: true,

    scores: {
        reasoning: 90,
        coding: 82,
        mathematics: 88,
        creativity: 92,
        vision: 99,
        speed: 100,
        reliability: 98,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 16384,
    },
});

export default [
    OpenRouterQwenVL7B,
];