import type {
    AIProvider,
    AIResponse,
    GenerateOptions,
} from "../../types";
export class RetryManager {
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
                lastError = error;

                if (
                    attempt < this.retries
                ) {
                    await this.delay(
                        500 *
                        (attempt + 1)
                    );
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
                lastError = error;

                if (
                    attempt < this.retries
                ) {
                    await this.delay(
                        500 *
                        (attempt + 1)
                    );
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