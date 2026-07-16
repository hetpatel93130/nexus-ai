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

    priority: 99,

    vision: false,

    scores: {
        reasoning: 97,
        coding: 95,
        mathematics: 96,
        creativity: 100,
        vision: 0,
        speed: 97,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export default [
   
    
];