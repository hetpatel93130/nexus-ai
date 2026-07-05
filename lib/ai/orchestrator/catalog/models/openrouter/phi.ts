import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterPhi4 = createOpenRouterModel({
    id: "openrouter-phi-4",
    name: "Phi 4",
    apiModel: "microsoft/phi-4",

    priority: 90,

    scores: {
        reasoning: 91,
        coding: 90,
        mathematics: 90,
        creativity: 89,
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
    OpenRouterPhi4,
];