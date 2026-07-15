import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterDeepSeekR1 = createOpenRouterModel({
    id: "openrouter-deepseek-r1",

    name: "DeepSeek R1",

    apiModel: "deepseek/deepseek-r1",

    priority: 96,

    vision: false,

    scores: {
        reasoning: 98,
        coding: 100,
        mathematics: 99,
        creativity: 87,
        vision: 0,
        speed: 86,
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

    priority: 94,

    vision: false,

    scores: {
        reasoning: 95,
        coding: 99,
        mathematics: 95,
        creativity: 93,
        vision: 0,
        speed: 99,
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