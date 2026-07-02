import { Capability } from "../../types/Capability";
import { createModel } from "../../factory/ModelFactory";

export const Gemini25Flash = createModel({
    id: "gemini-2.5-flash",

    name: "Gemini 2.5 Flash",

    provider: "gemini",

    apiModel: "gemini-2.5-flash",

    priority: 100,

    capabilities: [
        Capability.CHAT,
        Capability.REASONING,
        Capability.CODING,
        Capability.VISION,
        Capability.LONG_CONTEXT,
        Capability.STREAMING,
        Capability.JSON,
        Capability.TOOL_USE,
        Capability.FUNCTION_CALLING,
        Capability.MULTIMODAL,
    ],

    scores: {
        reasoning: 95,
        coding: 94,
        mathematics: 93,
        creativity: 92,
        vision: 98,
        speed: 99,
        reliability: 96,
        instructionFollowing: 97,
    },

    features: {
        streaming: true,
        vision: true,
        functionCalling: true,
        json: true,
        tools: true,
    },
});

export const Gemini25Pro = createModel({
    id: "gemini-2.5-pro",

    name: "Gemini 2.5 Pro",

    provider: "gemini",

    apiModel: "gemini-2.5-pro",

    priority: 110,

    capabilities: [
        Capability.CHAT,
        Capability.REASONING,
        Capability.CODING,
        Capability.VISION,
        Capability.LONG_CONTEXT,
        Capability.STREAMING,
        Capability.JSON,
        Capability.TOOL_USE,
        Capability.FUNCTION_CALLING,
        Capability.MULTIMODAL,
    ],

    scores: {
        reasoning: 99,
        coding: 98,
        mathematics: 99,
        creativity: 97,
        vision: 99,
        speed: 88,
        reliability: 98,
        instructionFollowing: 99,
    },

    features: {
        streaming: true,
        vision: true,
        functionCalling: true,
        json: true,
        tools: true,
    },
});

export default [
    Gemini25Flash,
    Gemini25Pro,
];