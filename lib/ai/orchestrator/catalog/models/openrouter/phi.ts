import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterPhi4 = createOpenRouterModel({
    id: "openrouter-phi4",

    name: "Phi 4",

    apiModel: "microsoft/phi-4",

    priority: 91,

    vision: false,

    scores: {
        reasoning: 92,
        coding: 91,
        mathematics: 91,
        creativity: 90,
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

export const OpenRouterPhi4Mini = createOpenRouterModel({
    id: "openrouter-phi4-mini",

    name: "Phi 4 Mini",

    apiModel: "microsoft/phi-4-mini",

    priority: 88,

    vision: false,

    scores: {
        reasoning: 88,
        coding: 88,
        mathematics: 88,
        creativity: 88,
        vision: 0,
        speed: 100,
        reliability: 95,
        instructionFollowing: 93,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 16384,
    },
});

export default [
    OpenRouterPhi4,
    OpenRouterPhi4Mini,
];