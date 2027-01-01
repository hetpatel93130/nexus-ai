import { TaskAnalyzer } from "./engines/TaskAnalyzer";
import { RetryManager } from "./engines/RetryManager";

import { DecisionEngine } from "./decision/DecisionEngine";

import { ModelRegistry } from "./registry/ModelRegistry";

import { ProviderResolver } from "./runtime/ProviderResolver";
import { SwitchModelError } from "./runtime/SwitchModelError";
import { StreamInterruptedError } from "./runtime/StreamInterruptedError";


import { ScoringContextFactory } from "./scoring/ScoringContextFactory";
import { HealthEngine } from "./engines/HealthEngine";
import { MetricsEngine } from "./engines/MetricsEngine";
import { ContextFilter } from "./engines/ContextFilter";
import type { StreamEvent } from "../stream";
import { capabilityExecutor } from "../capabilities/CapabilityExecutor";
import type {
    AIResponse,
    GenerateOptions,
} from "../types";

export class AIOrchestrator {
    constructor(
        private readonly models: ModelRegistry,

        private readonly providers: ProviderResolver,

        private readonly analyzer: TaskAnalyzer,

        private readonly contextFactory: ScoringContextFactory,

        private readonly decisionEngine: DecisionEngine,

        private readonly retry: RetryManager,

        private readonly health: HealthEngine,

        private readonly metrics: MetricsEngine,

        private readonly contextFilter: ContextFilter
    ) { }



    async generate(
        options: GenerateOptions
    ): Promise<AIResponse> {
        options = this.withDeadline(options);
        const latestUserMessage =
            [...options.messages]
                .reverse()
                .find(message => message.role === "user")
                ?.content ?? "";


        const task = this.analyzer.analyze(
            latestUserMessage,
            options.images?.length ?? 0,
            { ...options, streaming: false }
        );

        
        const capabilityResponse =
            await capabilityExecutor.execute(
                options,
                task
            );

        if (capabilityResponse) {
            return capabilityResponse;
        }

        this.health.refreshAll(
            this.models.getAll()
        );

        const forceProvider =
            process.env.FORCE_PROVIDER;

        const availableModels =
            this.models
                .getAvailable()
                .filter(
                    (model) =>
                        !forceProvider ||
                        model.provider === forceProvider
                );

        const candidates =
            this.contextFilter.filter(
                availableModels,
                task
            );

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

        let lastError: unknown;

        for (const ranked of decision.ranked.slice(0, 3)) {

            const model =
                this.models.get(
                    ranked.modelId
                );

            if (!model || !this.health.tryAcquire(model)) {
                continue;
            }

            try {
                options.signal?.throwIfAborted();
                const provider = this.providers.resolve(model);

                const started =
                    performance.now();

                const response =
                    await this.retry.generate(
                        provider,
                        {
                            ...options,
                            model: model.apiModel,
                            maxTokens: Math.min(options.maxTokens ?? task.estimatedOutputTokens ?? 2048, model.limits.maxOutputTokens),
                        }
                    );

                const latency =
                    performance.now() - started;

                this.health.markSuccess(
                    model,
                    latency
                );
                this.metrics.recordSuccess(
                    model,
                    {
                        latency,
                    }
                );

                response.metadata = {
                    provider: model.provider,
                    model: model.name,
                    apiModel: model.apiModel,
                    score: ranked.total,
                    fallback: ranked !== decision.ranked[0],
                };


                return response;
            } catch (error) {

                options.signal?.throwIfAborted();
                lastError = error;
                if (error instanceof SwitchModelError || error instanceof StreamInterruptedError) {
                    this.health.markFailure(model);
                    this.metrics.recordFailure(model);
                }

                if (
                    error instanceof
                    SwitchModelError
                ) {
                    continue;
                }

                throw error;
            } finally {
                this.health.release(model);
            }
        }

        throw (
            lastError ??
            new Error(
                "No AI model could satisfy the request."
            )
        );
    }

    async *generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string | StreamEvent> {
        options = this.withDeadline(options);
        const latestUserMessage =
            [...options.messages]
                .reverse()
                .find((message) => message.role === "user")
                ?.content ?? "";

        const task =
            this.analyzer.analyze(
                latestUserMessage,
                options.images?.length ?? 0,
                { ...options, streaming: true }
            );

        


        const capabilityResponse =
            await capabilityExecutor.execute(
                options,
                task
            );

        if (capabilityResponse) {

            yield {
                type: "routing",
                data: capabilityResponse.metadata,
            };

            if (capabilityResponse.imageUrl || capabilityResponse.imageBase64) {

                yield {
                    type: "image",
                    data: {
                        imageUrl:
                            capabilityResponse.imageUrl,

                        imageBase64:
                            capabilityResponse.imageBase64,

                        revisedPrompt:
                            capabilityResponse.revisedPrompt,
                    },
                };

            } else {

                if (capabilityResponse.text) {
                    yield {
                        type: "token",
                        data: capabilityResponse.text,
                    };
                }

            }

            return;
        }

        this.health.refreshAll(
            this.models.getAll()
        );


        const forceProvider =
            process.env.FORCE_PROVIDER;

        const availableModels =
            this.models
                .getAvailable()
                .filter(
                    (model) =>
                        !forceProvider ||
                        model.provider === forceProvider
                );


        const candidates =
            this.contextFilter.filter(
                availableModels,
                task
            );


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



        let lastError: unknown;

        for (const ranked of decision.ranked.slice(0, 3)) {


            const model =
                this.models.get(
                    ranked.modelId
                );


            if (!model || !this.health.tryAcquire(model)) {
                continue;
            }

            try {
                options.signal?.throwIfAborted();
                const provider = this.providers.resolve(model);

                const started = performance.now();

                const routing = {
                        provider: model.provider,
                        model: model.name,
                        apiModel: model.apiModel,

                        score: ranked.total,
                        latency: 0,
                        fallback: ranked !== decision.ranked[0],

                        reasoning: model.scores.reasoning,
                        coding: model.scores.coding,
                        mathematics: model.scores.mathematics,
                        creativity: model.scores.creativity,
                        vision: model.scores.vision,
                        speed: model.scores.speed,
                        reliability: model.scores.reliability,
                        instructionFollowing:
                            model.scores.instructionFollowing,

                        contextWindow:
                            model.limits.contextWindow,
                        maxOutputTokens:
                            model.limits.maxOutputTokens,
                };
                yield { type: "routing", data: routing };
                let timeToFirstToken: number | undefined;
                for await (const token of this.retry.generateStream(
                    provider,
                    {
                        ...options,
                        model: model.apiModel,
                        maxTokens: Math.min(options.maxTokens ?? task.estimatedOutputTokens ?? 2048, model.limits.maxOutputTokens),
                    }
                )) {
                    timeToFirstToken ??= performance.now() - started;
                    yield token;
                }

                const latency =
                    performance.now() - started;

                this.health.markSuccess(
                    model,
                    latency
                );
                this.metrics.recordSuccess(
                    model,
                    {
                        latency,
                        timeToFirstToken,
                        streamed: true,
                    }
                );
                yield { type: "routing", data: { ...routing, latency, timeToFirstToken } };

                return;

            } catch (error) {

                options.signal?.throwIfAborted();
                lastError = error;
                if (error instanceof SwitchModelError || error instanceof StreamInterruptedError) {
                    this.health.markFailure(model);
                    this.metrics.recordFailure(model);
                }

                if (
                    error instanceof
                    SwitchModelError
                ) {
                    continue;
                }

                throw error;
            } finally {
                this.health.release(model);
            }
        }

        throw (
            lastError ??
            new Error(
                "No AI model could satisfy the request."
            )
        );
    }
    private withDeadline(options: GenerateOptions): GenerateOptions {
        const deadline = AbortSignal.timeout(120_000);
        return { ...options, signal: options.signal
            ? AbortSignal.any([options.signal, deadline]) : deadline };
    }
}