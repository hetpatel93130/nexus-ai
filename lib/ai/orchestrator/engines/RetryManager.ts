import {
    ErrorAction,
    ErrorClassifier,
} from "../runtime/ErrorClassifier";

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

        for (
            let attempt = 0;
            attempt <= this.retries;
            attempt++
        ) {
            try {
                return await provider.generate(
                    options
                );
            } catch (error) {

                console.error("\n==============================");
                console.error("PROVIDER:", provider.name);
                console.error("ERROR:");
                console.error(error);
                console.error("==============================\n");

                lastError = error;

                const action =
                    this.classifier.classify(
                        error
                    );

                switch (action) {

                    case ErrorAction.SwitchModel:

                        console.log(
                            "➡️ Switching to next model..."
                        );

                        throw new SwitchModelError(
                            error instanceof Error
                                ? error.message
                                : "Switching to next model."
                        );

                    case ErrorAction.Fatal:
                        throw error;

                    case ErrorAction.Retry:

                        console.log(
                            `🔄 Retry ${attempt + 1}/${this.retries}`
                        );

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

        for (
            let attempt = 0;
            attempt <= this.retries;
            attempt++
        ) {
            try {
                yield* provider.generateStream(
                    options
                );

                return;
            } catch (error) {

                console.error("\n==============================");
                console.error("PROVIDER:", provider.name);
                console.error("ERROR:");
                console.error(error);
                console.error("==============================\n");

                lastError = error;

                const action =
                    this.classifier.classify(
                        error
                    );

                switch (action) {

                    case ErrorAction.SwitchModel:

                        console.log(
                            `➡️ ${provider.name}: switching to another model`
                        );

                        throw new SwitchModelError(
                            error instanceof Error
                                ? error.message
                                : "Switching to next model."
                        );

                    case ErrorAction.Fatal:
                        throw error;

                    case ErrorAction.Retry:

                        console.log(
                            `🔄 Retry ${attempt + 1}/${this.retries}`
                        );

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