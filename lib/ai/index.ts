import { AIManager } from "./manager";
import { GeminiProvider } from "./providers/gemini";

export const aiManager = new AIManager(
    new GeminiProvider()
);

export * from "./types";