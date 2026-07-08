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
    Capability.VISION,
    Capability.IMAGE_UNDERSTANDING,
    Capability.MULTIMODAL,
];

const commonFeatures = {
    streaming: true,
    vision: true,
    functionCalling: true,
    json: true,
    tools: true,
};

export const GPT5 = createModel({
    id: "gpt-5",
    name: "GPT-5",
    provider: Provider.OPENAI,
    apiModel: "gpt-5",
    priority: 120,
    capabilities: commonCapabilities,
    scores: {
        reasoning: 100,
        coding: 99,
        mathematics: 99,
        creativity: 98,
        vision: 99,
        speed: 88,
        reliability: 99,
        instructionFollowing: 100,
    },
    features: commonFeatures,
});

export const GPT5Mini = createModel({
    id: "gpt-5-mini",
    name: "GPT-5 Mini",
    provider: Provider.OPENAI,
    apiModel: "gpt-5-mini",
    priority: 104,
    capabilities: commonCapabilities,
    scores: {
        reasoning: 95,
        coding: 95,
        mathematics: 95,
        creativity: 94,
        vision: 96,
        speed: 98,
        reliability: 98,
        instructionFollowing: 97,
    },
    features: commonFeatures,
});

export const GPT5Nano = createModel({
    id: "gpt-5-nano",
    name: "GPT-5 Nano",
    provider: Provider.OPENAI,
    apiModel: "gpt-5-nano",
    priority: 96,
    capabilities: commonCapabilities,
    scores: {
        reasoning: 88,
        coding: 88,
        mathematics: 87,
        creativity: 86,
        vision: 90,
        speed: 100,
        reliability: 97,
        instructionFollowing: 92,
    },
    features: commonFeatures,
});

export const GPT41 = createModel({
    id: "gpt-4.1",
    name: "GPT-4.1",
    provider: Provider.OPENAI,
    apiModel: "gpt-4.1",
    priority: 101,
    capabilities: commonCapabilities,
    scores: {
        reasoning: 97,
        coding: 98,
        mathematics: 97,
        creativity: 96,
        vision: 98,
        speed: 92,
        reliability: 98,
        instructionFollowing: 98,
    },
    features: commonFeatures,
});

export const GPT41Mini = createModel({
    id: "gpt-4.1-mini",
    name: "GPT-4.1 Mini",
    provider: Provider.OPENAI,
    apiModel: "gpt-4.1-mini",
    priority: 98,
    capabilities: commonCapabilities,
    scores: {
        reasoning: 92,
        coding: 93,
        mathematics: 92,
        creativity: 92,
        vision: 94,
        speed: 98,
        reliability: 97,
        instructionFollowing: 95,
    },
    features: commonFeatures,
});

export const GPT4o = createModel({
    id: "gpt-4o",
    name: "GPT-4o",
    provider: Provider.OPENAI,
    apiModel: "gpt-4o",
    priority: 99,
    capabilities: commonCapabilities,
    scores: {
        reasoning: 95,
        coding: 96,
        mathematics: 95,
        creativity: 96,
        vision: 99,
        speed: 96,
        reliability: 98,
        instructionFollowing: 97,
    },
    features: commonFeatures,
});

export const GPT4oMini = createModel({
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: Provider.OPENAI,
    apiModel: "gpt-4o-mini",
    priority: 95,
    capabilities: commonCapabilities,
    scores: {
        reasoning: 90,
        coding: 91,
        mathematics: 90,
        creativity: 91,
        vision: 94,
        speed: 99,
        reliability: 97,
        instructionFollowing: 94,
    },
    features: commonFeatures,
});
export const GPTImage1 = createModel({
    id: "gpt-image-1",

    name: "GPT Image 1",

    provider: Provider.OPENAI,

    apiModel: "gpt-image-1",

    priority: 97,

    capabilities: [
        Capability.IMAGE_GENERATION,
        Capability.MULTIMODAL,
    ],

    scores: {
        reasoning: 0,
        coding: 0,
        mathematics: 0,
        creativity: 100,
        vision: 100,
        speed: 92,
        reliability: 99,
        instructionFollowing: 100,
    },

    features: {
        streaming: false,
        vision: false,
        functionCalling: false,
        json: false,
        tools: false,
    },
});

export default [
    GPT5,
    GPT5Mini,
    GPT5Nano,
    GPT41,
    GPT41Mini,
    GPT4o,
    GPT4oMini,
    GPTImage1,
];