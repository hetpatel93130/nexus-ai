import { createOpenRouterModel } from "../../../factory/OpenRouterModelFactory";

export const OpenRouterClaudeSonnet45 = createOpenRouterModel({
    id: "openrouter-claude-sonnet-45",

    name: "Claude Sonnet 4.5",

    apiModel: "anthropic/claude-sonnet-4.5",

    priority: 100,

    vision: true,

    scores: {
        reasoning: 99,
        coding: 99,
        mathematics: 97,
        creativity: 100,
        vision: 99,
        speed: 95,
        reliability: 100,
        instructionFollowing: 100,
    },

    limits: {
        contextWindow: 200000,
        maxOutputTokens: 64000,
    },
});

export const OpenRouterClaudeOpus4 = createOpenRouterModel({
    id: "openrouter-claude-opus-4",

    name: "Claude Opus 4",

    apiModel: "anthropic/claude-opus-4",

    priority: 99,

    vision: true,

    scores: {
        reasoning: 100,
        coding: 99,
        mathematics: 99,
        creativity: 100,
        vision: 99,
        speed: 91,
        reliability: 100,
        instructionFollowing: 100,
    },

    limits: {
        contextWindow: 200000,
        maxOutputTokens: 32000,
    },
});

export const OpenRouterClaude37Sonnet = createOpenRouterModel({
    id: "openrouter-claude-37-sonnet",

    name: "Claude 3.7 Sonnet",

    apiModel: "anthropic/claude-3.7-sonnet",

    priority: 98,

    vision: true,

    scores: {
        reasoning: 99,
        coding: 99,
        mathematics: 97,
        creativity: 98,
        vision: 98,
        speed: 95,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 200000,
        maxOutputTokens: 64000,
    },
});

export const OpenRouterClaude35Sonnet = createOpenRouterModel({
    id: "openrouter-claude-35-sonnet",

    name: "Claude 3.5 Sonnet",

    apiModel: "anthropic/claude-3.5-sonnet",

    priority: 96,

    vision: true,

    scores: {
        reasoning: 97,
        coding: 98,
        mathematics: 96,
        creativity: 98,
        vision: 98,
        speed: 97,
        reliability: 99,
        instructionFollowing: 99,
    },

    limits: {
        contextWindow: 200000,
        maxOutputTokens: 8192,
    },
});

export const OpenRouterClaude35Haiku = createOpenRouterModel({
    id: "openrouter-claude-35-haiku",

    name: "Claude 3.5 Haiku",

    apiModel: "anthropic/claude-3.5-haiku",

    priority: 93,

    vision: true,

    scores: {
        reasoning: 90,
        coding: 92,
        mathematics: 90,
        creativity: 91,
        vision: 94,
        speed: 100,
        reliability: 98,
        instructionFollowing: 95,
    },

    limits: {
        contextWindow: 200000,
        maxOutputTokens: 8192,
    },
});

export default [
    OpenRouterClaudeSonnet45,
    OpenRouterClaudeOpus4,
    OpenRouterClaude37Sonnet,
    OpenRouterClaude35Sonnet,
    OpenRouterClaude35Haiku,
];