import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterDeepSeekR1 = createOpenRouterModel({
    id: "openrouter-deepseek-r1",

    name: "DeepSeek R1",

    apiModel: "deepseek/deepseek-r1",

    priority: 99,

    vision: false,

    scores: {
        reasoning: 100,
        coding: 99,
        mathematics: 100,
        creativity: 92,
        vision: 0,
        speed: 89,
        reliability: 98,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterDeepSeekV3 = createOpenRouterModel({
    id: "openrouter-deepseek-v3",

    name: "DeepSeek V3",

    apiModel: "deepseek/deepseek-chat",

    priority: 97,

    vision: false,

    scores: {
        reasoning: 97,
        coding: 98,
        mathematics: 97,
        creativity: 95,
        vision: 0,
        speed: 96,
        reliability: 98,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterDeepSeekR1,
    OpenRouterDeepSeekV3,
];