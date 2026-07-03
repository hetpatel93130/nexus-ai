import { BaseOpenAICompatibleProvider } from "./base/BaseOpenAICompatibleProvider";

export class OpenRouterProvider extends BaseOpenAICompatibleProvider {
    constructor() {
        super({
            providerName: "openrouter",

            apiKey: process.env.OPENROUTER_API_KEY!,

            baseURL: "https://openrouter.ai/api/v1",

            headers: {
                "HTTP-Referer": "http://localhost:3000",
                "X-Title": "Nexus AI",
            },
        });
    }
}