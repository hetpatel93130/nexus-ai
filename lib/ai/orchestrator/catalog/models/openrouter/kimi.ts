import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterKimiK2 = createOpenRouterModel({
    id: "openrouter-kimi-k2",
    name: "Kimi K2",
    apiModel: "moonshotai/kimi-k2",

    priority: 95,

    scores: {
        reasoning: 97,
        coding: 95,
        mathematics: 96,
        creativity: 98,
        vision: 0,
        speed: 92,
        reliability: 96,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterKimiK2,
];