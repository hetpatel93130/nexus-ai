import {
    ErrorAction,
    ErrorClassifier,
} from "../runtime/ErrorClassifier";
import { contextComposer } from "../../context/ContextComposer";
import { SwitchModelError } from "../runtime/SwitchModelError";

import type {
    AIProvider,
    AIResponse,
    GenerateOptions,
} from "../../types";

export class RetryManager {
    private readonly classifier =
        new ErrorClassifier();

    constructor(
        private readonly retries = 2
    ) { }

    async generate(
        provider: AIProvider,
        options: GenerateOptions
    ): Promise<AIResponse> {
        let lastError: unknown;

        const messages =
            await contextComposer.compose(
                options
            );

        for (
            let attempt = 0;
            attempt <= this.retries;
            attempt++
        ) {
            try {

                return await provider.generate({
                    ...options,
                    messages,
                });
            } catch (error) {


                lastError = error;

                const action =
                    this.classifier.classify(
                        error
                    );

                switch (action) {

                    case ErrorAction.SwitchModel:



                        throw new SwitchModelError(
                            error instanceof Error
                                ? error.message
                                : "Switching to next model."
                        );

                    case ErrorAction.Fatal:
                        throw error;

                    case ErrorAction.Retry:



                        if (
                            attempt < this.retries
                        ) {
                            await this.delay(
                                500 * (attempt + 1)
                            );

                            continue;
                        }

                        break;
                }
            }
        }

        throw lastError;
    }

    async *generateStream(
        provider: AIProvider,
        options: GenerateOptions
    ): AsyncGenerator<string> {
        let lastError: unknown;

        const messages =
            await contextComposer.compose(
                options
            );

        for (
            let attempt = 0;
            attempt <= this.retries;
            attempt++
        ) {
            try {

                yield* provider.generateStream({
                    ...options,
                    messages,
                });

                return;
            } catch (error) {



                lastError = error;

                const action =
                    this.classifier.classify(
                        error
                    );

                switch (action) {

                    case ErrorAction.SwitchModel:



                        throw new SwitchModelError(
                            error instanceof Error
                                ? error.message
                                : "Switching to next model."
                        );

                    case ErrorAction.Fatal:
                        throw error;

                    case ErrorAction.Retry:



                        if (
                            attempt < this.retries
                        ) {
                            await this.delay(
                                500 * (attempt + 1)
                            );

                            continue;
                        }

                        break;
                }
            }
        }

        throw lastError;
    }

    private delay(
        ms: number
    ): Promise<void> {
        return new Promise(
            (resolve) =>
                setTimeout(
                    resolve,
                    ms
                )
        );
    }
}