import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGLM45 = createOpenRouterModel({
    id: "openrouter-glm-4.5",
    name: "GLM 4.5",
    apiModel: "z-ai/glm-4.5",

    priority: 94,

    scores: {
        reasoning: 96,
        coding: 94,
        mathematics: 95,
        creativity: 94,
        vision: 0,
        speed: 93,
        reliability: 96,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterGLM45,
];