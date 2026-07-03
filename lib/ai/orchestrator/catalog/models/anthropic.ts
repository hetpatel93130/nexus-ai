import { Capability } from "../../types/Capability";
import { createModel } from "../../factory/ModelFactory";
import { Provider } from "../../types/Provider";

const commonCapabilities = [
    Capability.CHAT,
    Capability.REASONING,
    Capability.CODING,
    Capability.LONG_CONTEXT,
    Capability.STREAMING,
    Capability.JSON,
    Capability.TOOL_USE,
    Capability.FUNCTION_CALLING,
];

const commonFeatures = {
    streaming: true,
    vision: true,
    functionCalling: true,
    json: true,
    tools: true,
};

export const ClaudeOpus = createModel({
    id: "claude-opus",

    name: "Claude Opus",

    provider: Provider.ANTHROPIC,

    apiModel: "claude-opus-4-1",

    priority: 130,

    capabilities: [
        ...commonCapabilities,
        Capability.VISION,
        Capability.MULTIMODAL,
    ],

    scores: {
        reasoning: 99,
        coding: 99,
        mathematics: 97,
        creativity: 99,
        vision: 98,
        speed: 86,
        reliability: 99,
        instructionFollowing: 99,
    },

    features: commonFeatures,
});

export const ClaudeSonnet = createModel({
    id: "claude-sonnet",

    name: "Claude Sonnet",

    provider: Provider.ANTHROPIC,

    apiModel: "claude-sonnet-4-5",

    priority: 106,

    capabilities: [
        ...commonCapabilities,
        Capability.VISION,
        Capability.MULTIMODAL,
    ],

    scores: {
        reasoning: 97,
        coding: 99,
        mathematics: 96,
        creativity: 97,
        vision: 97,
        speed: 94,
        reliability: 98,
        instructionFollowing: 98,
    },

    features: commonFeatures,
});

export const ClaudeHaiku = createModel({
    id: "claude-haiku",

    name: "Claude Haiku",

    provider: Provider.ANTHROPIC,

    apiModel: "claude-haiku-4-5",

    priority: 97,

    capabilities: [
        ...commonCapabilities,
        Capability.VISION,
        Capability.MULTIMODAL,
    ],

    scores: {
        reasoning: 90,
        coding: 91,
        mathematics: 90,
        creativity: 91,
        vision: 92,
        speed: 100,
        reliability: 97,
        instructionFollowing: 95,
    },

    features: commonFeatures,
});

export default [
    ClaudeOpus,
    ClaudeSonnet,
    ClaudeHaiku,
];