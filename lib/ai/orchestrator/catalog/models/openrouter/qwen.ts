import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterQwen37Plus = createOpenRouterModel({
    id: "openrouter-qwen-3.7-plus",

    name: "Qwen 3.7 Plus",

    apiModel: "qwen/qwen3.7-plus",

    priority: 99,

    vision: true,

    scores: {
        reasoning: 100,
        coding: 100,
        mathematics: 100,
        creativity: 95,
        vision: 97,
        speed: 94,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 262144,
        maxOutputTokens: 65536,
    },
});

export default [
    OpenRouterQwen37Plus,
];