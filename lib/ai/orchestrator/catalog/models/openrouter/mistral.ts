import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterMistralLarge = createOpenRouterModel({
    id: "openrouter-mistral-large",
    name: "Mistral Large",
    apiModel: "mistralai/mistral-large",
    priority: 94,

    scores: {
        reasoning: 96,
        coding: 94,
        mathematics: 94,
        creativity: 96,
        vision: 0,
        speed: 92,
        reliability: 97,
        instructionFollowing: 96,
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
    priority: 92,

    scores: {
        reasoning: 92,
        coding: 91,
        mathematics: 91,
        creativity: 93,
        vision: 0,
        speed: 98,
        reliability: 95,
        instructionFollowing: 94,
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