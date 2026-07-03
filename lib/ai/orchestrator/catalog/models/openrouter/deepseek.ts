import { Capability } from "../../../types/Capability";
import { Provider } from "../../../types/Provider";
import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterDeepSeekR1 = createOpenRouterModel({
    id: "openrouter-deepseek-r1",

    name: "DeepSeek R1",


    apiModel: "deepseek/deepseek-r1",

    priority: 99,



    scores: {
        reasoning: 100,
        coding: 96,
        mathematics: 99,
        creativity: 92,
        vision: 0,
        speed: 88,
        reliability: 95,
        instructionFollowing: 97,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },


});

export const OpenRouterQwen3 = createOpenRouterModel({
    id: "openrouter-qwen3",

    name: "Qwen 3",



    apiModel: "qwen/qwen3-235b-a22b",

    priority: 97,



    scores: {
        reasoning: 98,
        coding: 95,
        mathematics: 97,
        creativity: 94,
        vision: 0,
        speed: 90,
        reliability: 96,
        instructionFollowing: 98,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },


});

export default [
    OpenRouterDeepSeekR1,
    OpenRouterQwen3,
];