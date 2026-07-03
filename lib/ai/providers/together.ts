import { BaseOpenAICompatibleProvider } from "./base/BaseOpenAICompatibleProvider";

export class TogetherProvider extends BaseOpenAICompatibleProvider {
    constructor() {
        super({
            providerName: "together",

            apiKey: process.env.TOGETHER_API_KEY!,

            baseURL: "https://api.together.xyz/v1",
        });
    }
}