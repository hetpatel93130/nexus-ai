import { TaskAnalyzer } from "./engines/TaskAnalyzer";
import { RetryManager } from "./engines/RetryManager";

import { DecisionEngine } from "./decision/DecisionEngine";

import { ModelRegistry } from "./registry/ModelRegistry";

import { ProviderResolver } from "./runtime/ProviderResolver";
import { SwitchModelError } from "./runtime/SwitchModelError";
import { documentPromptBuilder } from "../documents/DocumentPromptBuilder";

import { ScoringContextFactory } from "./scoring/ScoringContextFactory";
import { HealthEngine } from "./engines/HealthEngine";
import { MetricsEngine } from "./engines/MetricsEngine";
import { ContextFilter } from "./engines/ContextFilter";
import type { StreamEvent } from "../stream";
import { routingInspector } from "../runtime/RoutingInspector";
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

    private buildPrompt(
        options: GenerateOptions
    ): string {
        const conversation = options.messages
            .map((m) => m.content)
            .join("\n");

        const now = new Date();

        const systemContext = [
            "===== Nexus System Context =====",
            `Current date: ${now.toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Kolkata",
            })}`,
            `Current time: ${now.toLocaleTimeString("en-IN", {
                timeZone: "Asia/Kolkata",
            })}`,
            "Timezone: Asia/Kolkata",
            "Use this information whenever the user asks about today's date, current time, tomorrow, yesterday, or any relative date.",
            "",
        ].join("\n");

        if (!options.documents || options.documents.length === 0) {
            return [
                systemContext,
                "===== Conversation =====",
                conversation,
            ].join("\n\n");
        }

        const documentContext = documentPromptBuilder.build(
            options.documents
        );

        return [
            systemContext,
            documentContext,
            "",
            "===== Conversation =====",
            conversation,
        ].join("\n");
    }

    async generate(
        options: GenerateOptions
    ): Promise<AIResponse> {

        const prompt =
            this.buildPrompt(options);

        const task =
            this.analyzer.analyze(
                prompt,
                options.images?.length ?? 0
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

        for (const ranked of decision.ranked) {

            const model =
                this.models.get(
                    ranked.modelId
                );

            if (!model) {
                continue;
            }

            const provider =
                this.providers.resolve(
                    model
                );

            try {

                const started =
                    performance.now();

                const response =
                    await this.retry.generate(
                        provider,
                        {
                            ...options,
                            model: model.apiModel,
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
                routingInspector.set({
                    provider: model.provider,
                    model: model.name,
                    apiModel: model.apiModel,
                    score: ranked.total,
                    latency,
                    fallback:
                        ranked !== decision.ranked[0],
                });

                response.metadata = {
                    provider: model.provider,
                    model: model.name,
                    apiModel: model.apiModel,
                    score: ranked.total,
                    fallback: ranked !== decision.ranked[0],
                };
                console.table({
                    Provider: model.provider,
                    Model: model.name,
                    API: model.apiModel,
                    Score: ranked.total,
                    Latency: `${latency.toFixed(0)} ms`,
                    Fallback:
                        ranked !== decision.ranked[0],
                });

                return response;
            } catch (error) {

                lastError = error;
                this.health.markFailure(
                    model
                );
                this.metrics.recordFailure(
                    model
                );

                if (
                    error instanceof
                    SwitchModelError
                ) {
                    continue;
                }

                throw error;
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


        const latestUserMessage =
            [...options.messages]
                .reverse()
                .find((message) => message.role === "user")
                ?.content ?? "";

        const task =
            this.analyzer.analyze(
                latestUserMessage,
                options.images?.length ?? 0
            );

        const prompt =
            this.buildPrompt(options);

        console.log("TASK:");
        console.log(JSON.stringify(task, null, 2));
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

            if (capabilityResponse.imageUrl) {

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

                yield {
                    type: "done",
                };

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

        for (const ranked of decision.ranked) {
            console.log("Trying:", ranked.modelId);

            const model =
                this.models.get(
                    ranked.modelId
                );


            if (!model) {
                continue;
            }

            const provider =
                this.providers.resolve(
                    model
                );


            try {

                const started = performance.now();

                yield {
                    type: "routing",
                    data: {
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
                    },
                };
                yield* this.retry.generateStream(
                    provider,
                    {
                        ...options,
                        model:
                            model.apiModel,
                    }
                );

                const latency =
                    performance.now() - started;
                routingInspector.set({
                    provider: model.provider,
                    model: model.name,
                    apiModel: model.apiModel,
                    score: ranked.total,
                    fallback: ranked !== decision.ranked[0],
                });

                this.health.markSuccess(
                    model,
                    latency
                );
                this.metrics.recordSuccess(
                    model,
                    {
                        latency: 0,
                        streamed: true,
                    }
                );

                return;

            } catch (error) {

                lastError = error;
                this.health.markFailure(
                    model
                );
                this.metrics.recordFailure(
                    model
                );

                if (
                    error instanceof
                    SwitchModelError
                ) {
                    continue;
                }

                throw error;
            }
        }

        throw (
            lastError ??
            new Error(
                "No AI model could satisfy the request."
            )
        );
    }
}