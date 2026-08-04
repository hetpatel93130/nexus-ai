import { conversation } from "./conversation";

import { AIRouter } from "./orchestrator/routing/AIRouter";
import type { StreamEvent } from "./stream";

import type { GenerateOptions } from "./types";

export class AIManager {
    constructor(
        private readonly router: AIRouter
    ) { }

    async generate(
        options: GenerateOptions
    ) {


        return this.router.generate(
            conversation.build(options)
        );
    }
    

    generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string | StreamEvent> {



        return this.router.generateStream(
            conversation.build(options)
        );
    }
}