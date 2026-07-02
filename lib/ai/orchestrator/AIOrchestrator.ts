import { TaskAnalyzer } from "./engines/TaskAnalyzer";
import { RetryManager } from "./engines/RetryManager";

import { DecisionEngine } from "./decision/DecisionEngine";

import { ModelRegistry } from "./registry/ModelRegistry";

import { ProviderResolver } from "./runtime/ProviderResolver";

import { ScoringContextFactory } from "./scoring/ScoringContextFactory";

import type {
    AIResponse,
    GenerateOptions,
} from "../types";

export class AIOrchestrator {
    private readonly analyzer =
        new TaskAnalyzer();

    private readonly contextFactory =
        new ScoringContextFactory();

    private readonly decisionEngine =
        new DecisionEngine();

    constructor(
        private readonly models: ModelRegistry,

        private readonly providers: ProviderResolver,

        private readonly retry =
            new RetryManager()
    ) { }

    async generate(
        options: GenerateOptions
    ): Promise<AIResponse> {
        const prompt =
            options.messages
                .map((m) => m.content)
                .join("\n");

        const task =
            this.analyzer.analyze(prompt);

        const candidates =
            this.models.getAvailable();

        if (candidates.length === 0) {
            throw new Error(
                "No available AI models."
            );
        }

        const context =
            this.contextFactory.create(
                task,
                candidates
            );

        const decision =
            this.decisionEngine.decide(
                candidates,
                context
            );

        const provider =
            this.providers.resolve(
                decision.model
            );

        return this.retry.generate(
            provider,
            {
                ...options,

                model:
                    decision.model.apiModel,
            }
        );
    }

    async *generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string> {
        const prompt =
            options.messages
                .map((m) => m.content)
                .join("\n");

        const task =
            this.analyzer.analyze(prompt);

        const candidates =
            this.models.getAvailable();

        if (candidates.length === 0) {
            throw new Error(
                "No available AI models."
            );
        }

        const context =
            this.contextFactory.create(
                task,
                candidates
            );

        const decision =
            this.decisionEngine.decide(
                candidates,
                context
            );

        const provider =
            this.providers.resolve(
                decision.model
            );

        yield* this.retry.generateStream(
            provider,
            {
                ...options,

                model:
                    decision.model.apiModel,
            }
        );
    }
}