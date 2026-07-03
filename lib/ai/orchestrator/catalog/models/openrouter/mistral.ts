import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterMistralLarge = createOpenRouterModel({
    id: "openrouter-mistral-large",

    name: "Mistral Large",

    apiModel: "mistralai/mistral-large",

    priority: 94,

    scores: {
        reasoning: 95,
        coding: 93,
        mathematics: 93,
        creativity: 95,
        vision: 0,
        speed: 92,
        reliability: 96,
        instructionFollowing: 95,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export const OpenRouterMistralNemo = createOpenRouterModel({
    id: "openrouter-mistral-nemo",

    name: "Mistral Nemo",

    apiModel: "mistralai/mistral-nemo",

    priority: 91,

    scores: {
        reasoning: 91,
        coding: 90,
        mathematics: 90,
        creativity: 92,
        vision: 0,
        speed: 97,
        reliability: 94,
        instructionFollowing: 92,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterMistralLarge,
    OpenRouterMistralNemo,
];