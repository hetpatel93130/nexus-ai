import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterDeepSeekV4Pro = createOpenRouterModel({
    id: "openrouter-deepseek-v4-pro",

    name: "DeepSeek V4 Pro",

    apiModel: "deepseek/deepseek-v4-pro",

    priority: 100,

    vision: true,

    scores: {
        reasoning: 99,
        coding: 99,
        mathematics: 98,
        creativity: 97,
        vision: 99,
        speed: 95,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 1000000,
        maxOutputTokens: 64000,
    },
});

export default [
    OpenRouterDeepSeekV4Pro,
];