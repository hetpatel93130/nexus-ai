import { Capability } from "../../types/Capability";
import { createModel } from "../../factory/ModelFactory";
import { Provider } from "../../types/Provider";

export const GroqLlama33_70B = createModel({
    id: "llama-3.3-70b-versatile",

    name: "Llama 3.3 70B Versatile",

  provider: Provider.GROQ,

    apiModel: "llama-3.3-70b-versatile",

    priority: 95,

    capabilities: [
        Capability.CHAT,
        Capability.REASONING,
        Capability.CODING,
        Capability.MATHEMATICS,
        Capability.STREAMING,
        Capability.JSON,
        Capability.FUNCTION_CALLING,
    ],

    scores: {
        reasoning: 95,
        coding: 96,
        mathematics: 94,
        creativity: 92,
        vision: 0,
        speed: 99,
        reliability: 97,
        instructionFollowing: 96,
    },

    features: {
        streaming: true,
        vision: false,
        functionCalling: true,
        json: true,
        tools: true,
    },
});

export const GroqLlama31_8B = createModel({
    id: "llama-3.1-8b-instant",

    name: "Llama 3.1 8B Instant",

   provider: Provider.GROQ,

    apiModel: "llama-3.1-8b-instant",

    priority: 80,

    capabilities: [
        Capability.CHAT,
        Capability.CODING,
        Capability.MATHEMATICS,
        Capability.STREAMING,
        Capability.JSON,
        Capability.FUNCTION_CALLING,
    ],

    scores: {
        reasoning: 84,
        coding: 88,
        mathematics: 83,
        creativity: 84,
        vision: 0,
        speed: 100,
        reliability: 95,
        instructionFollowing: 90,
    },

    features: {
        streaming: true,
        vision: false,
        functionCalling: true,
        json: true,
        tools: true,
    },
});

export default [
    GroqLlama33_70B,
    GroqLlama31_8B,
];