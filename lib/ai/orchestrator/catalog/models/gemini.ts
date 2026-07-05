import { Capability } from "../../types/Capability";
import { createModel } from "../../factory/ModelFactory";
import { Provider } from "../../types/Provider";

export const Gemini25Flash = createModel({
    id: "gemini-2.5-flash",

    name: "Gemini 2.5 Flash",

    provider: Provider.GEMINI,

    apiModel: "gemini-2.5-flash",

    priority: 100,

    capabilities: [
        Capability.CHAT,
        Capability.REASONING,
        Capability.CODING,
        Capability.MATHEMATICS,
        Capability.VISION,
        Capability.IMAGE_UNDERSTANDING,
        Capability.LONG_CONTEXT,
        Capability.STREAMING,
        Capability.JSON,
        Capability.TOOL_USE,
        Capability.FUNCTION_CALLING,
        Capability.MULTIMODAL,
    ],

    scores: {
        reasoning: 96,
        coding: 95,
        mathematics: 95,
        creativity: 93,
        vision: 98,
        speed: 99,
        reliability: 97,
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

    provider: Provider.GEMINI,

    apiModel: "gemini-2.5-pro",

    priority: 110,

    capabilities: [
        Capability.CHAT,
        Capability.REASONING,
        Capability.CODING,
        Capability.MATHEMATICS,
        Capability.VISION,
        Capability.IMAGE_UNDERSTANDING,
        Capability.LONG_CONTEXT,
        Capability.STREAMING,
        Capability.JSON,
        Capability.TOOL_USE,
        Capability.FUNCTION_CALLING,
        Capability.MULTIMODAL,
    ],

    scores: {
        reasoning: 99,
        coding: 99,
        mathematics: 99,
        creativity: 97,
        vision: 99,
        speed: 90,
        reliability: 99,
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