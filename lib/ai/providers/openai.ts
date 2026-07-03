import { BaseOpenAICompatibleProvider } from "./base/BaseOpenAICompatibleProvider";

export class OpenAIProvider extends BaseOpenAICompatibleProvider {
    constructor() {
        super({
            providerName: "openai",
            apiKey: process.env.OPENAI_API_KEY!,
            baseURL: "https://api.openai.com/v1",
        });
    }
}