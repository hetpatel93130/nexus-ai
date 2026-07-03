import { Capability } from "../../../types/Capability";
import { Provider } from "../../../types/Provider";
import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterQwen3 = createOpenRouterModel({
    id: "openrouter-qwen3",

    name: "Qwen 3",



    apiModel: "qwen/qwen3-235b-a22b",

    priority: 97,



    scores: {
        reasoning: 98,
        coding: 96,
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

export const OpenRouterQwenCoder = createOpenRouterModel({
    id: "openrouter-qwen-coder",

    name: "Qwen Coder",



    apiModel: "qwen/qwen-2.5-coder-32b-instruct",

    priority: 95,



    scores: {
        reasoning: 94,
        coding: 99,
        mathematics: 93,
        creativity: 88,
        vision: 0,
        speed: 91,
        reliability: 95,
        instructionFollowing: 96,
    },

    limits: {
        contextWindow: 128000,
        maxOutputTokens: 8192,
    },


});

export default [
    OpenRouterQwen3,
    OpenRouterQwenCoder,
];