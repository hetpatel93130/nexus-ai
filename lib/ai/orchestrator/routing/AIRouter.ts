import { AIOrchestrator } from "../AIOrchestrator";
import type { StreamEvent } from "../../stream";

import type {
    AIResponse,
    GenerateOptions,
} from "../../types";

export class AIRouter {
    constructor(
        private readonly orchestrator: AIOrchestrator
    ) { }

    async generate(
        options: GenerateOptions
    ): Promise<AIResponse> {
        return this.orchestrator.generate(
            options
        );
    }

    async *generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string | StreamEvent> {



        yield* this.orchestrator.generateStream(
            options
        );
    }
}