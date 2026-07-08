import gemini from "./gemini";
import openai from "./openai";
import claude from "./claude";
import deepseek from "./deepseek";
import qwen from "./qwen";
import qwenVl from "./qwen-vl";
import llama from "./llama";
import mistral from "./mistral";
import glm from "./glm";
import kimi from "./kimi";
import gemma from "./gemma";
import phi from "./phi";

export default [
    // Google
    ...gemini,

    // OpenAI
    ...openai,

    // Anthropic
    ...claude,

    // DeepSeek
    ...deepseek,

    // Alibaba
    ...qwen,
    ...qwenVl,

    // Meta
    ...llama,

    // Mistral AI
    ...mistral,

    // Z.AI
    ...glm,

    // Moonshot AI
    ...kimi,

    // Google Gemma
    ...gemma,

    // Microsoft
    ...phi,
];