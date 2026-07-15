import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterGroqLlama3370B =
    createOpenRouterModel({
        id: "openrouter-groq-llama33-70b",

        name: "Groq • Llama 3.3 70B",

        apiModel:
            "meta-llama/llama-3.3-70b-instruct",

        priority: 60,

        vision: false,

        scores: {
            reasoning: 90,
            coding: 91,
            mathematics: 89,
            creativity: 90,
            vision: 0,
            speed: 100,
            reliability: 99,
            instructionFollowing: 97,
        },

        limits: {
            contextWindow: 131072,
            maxOutputTokens: 32768,
        },
    });

export const OpenRouterGroqLlama318B =
    createOpenRouterModel({
        id: "openrouter-groq-llama31-8b",

        name: "Groq • Llama 3.1 8B",

        apiModel:
            "meta-llama/llama-3.1-8b-instruct",

        priority: 55,

        vision: false,

        scores: {
            reasoning: 84,
            coding: 85,
            mathematics: 83,
            creativity: 86,
            vision: 0,
            speed: 100,
            reliability: 98,
            instructionFollowing: 95,
        },

        limits: {
            contextWindow: 131072,
            maxOutputTokens: 32768,
        },
    });

export default [
    OpenRouterGroqLlama3370B,
    OpenRouterGroqLlama318B,
];