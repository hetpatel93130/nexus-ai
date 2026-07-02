import { conversation } from "./conversation";

import type {
    AIProvider,
    GenerateOptions,
} from "./types";

export class AIManager {
    constructor(
        private readonly provider: AIProvider
    ) { }

    async generate(
        options: GenerateOptions
    ) {
        return this.provider.generate(
            conversation.build(options)
        );
    }

    generateStream(
        options: GenerateOptions
    ) {
        return this.provider.generateStream(
            conversation.build(options)
        );
    }
}