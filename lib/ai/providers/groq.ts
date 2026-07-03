import { BaseOpenAICompatibleProvider } from "./base/BaseOpenAICompatibleProvider";

export class GroqProvider extends BaseOpenAICompatibleProvider {
    constructor() {
        super({
            providerName: "groq",
            apiKey: process.env.GROQ_API_KEY!,
            baseURL: "https://api.groq.com/openai/v1",
        });
    }
}