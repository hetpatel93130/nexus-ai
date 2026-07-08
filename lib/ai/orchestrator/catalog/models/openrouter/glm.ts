import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGLM45 = createOpenRouterModel({
    id: "openrouter-glm45",

    name: "GLM 4.5",

    apiModel: "z-ai/glm-4.5",

    priority: 95,

    vision: false,

    scores: {
        reasoning: 97,
        coding: 95,
        mathematics: 96,
        creativity: 95,
        vision: 0,
        speed: 94,
        reliability: 97,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterGLM45Air = createOpenRouterModel({
    id: "openrouter-glm45-air",

    name: "GLM 4.5 Air",

    apiModel: "z-ai/glm-4.5-air",

    priority: 91,

    vision: false,

    scores: {
        reasoning: 92,
        coding: 91,
        mathematics: 92,
        creativity: 92,
        vision: 0,
        speed: 98,
        reliability: 96,
        instructionFollowing: 95,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterGLM45,
    OpenRouterGLM45Air,
];