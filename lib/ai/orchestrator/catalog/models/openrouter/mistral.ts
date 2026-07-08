import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterMistralLarge = createOpenRouterModel({
    id: "openrouter-mistral-large",

    name: "Mistral Large",

    apiModel: "mistralai/mistral-large",

    priority: 95,

    vision: false,

    scores: {
        reasoning: 97,
        coding: 95,
        mathematics: 95,
        creativity: 97,
        vision: 0,
        speed: 93,
        reliability: 98,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterMistralSmall = createOpenRouterModel({
    id: "openrouter-mistral-small",

    name: "Mistral Small",

    apiModel: "mistralai/mistral-small",

    priority: 93,

    vision: false,

    scores: {
        reasoning: 94,
        coding: 93,
        mathematics: 93,
        creativity: 94,
        vision: 0,
        speed: 97,
        reliability: 97,
        instructionFollowing: 96,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export const OpenRouterMistralNemo = createOpenRouterModel({
    id: "openrouter-mistral-nemo",

    name: "Mistral Nemo",

    apiModel: "mistralai/mistral-nemo",

    priority: 91,

    vision: false,

    scores: {
        reasoning: 92,
        coding: 92,
        mathematics: 92,
        creativity: 93,
        vision: 0,
        speed: 99,
        reliability: 96,
        instructionFollowing: 95,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 32768,
    },
});

export default [
    OpenRouterMistralLarge,
    OpenRouterMistralSmall,
    OpenRouterMistralNemo,
];