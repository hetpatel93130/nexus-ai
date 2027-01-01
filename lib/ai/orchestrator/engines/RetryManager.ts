import { ErrorAction, ErrorClassifier } from "../runtime/ErrorClassifier";
import { SwitchModelError } from "../runtime/SwitchModelError";
import { StreamInterruptedError } from "../runtime/StreamInterruptedError";
import type { AIProvider, AIResponse, GenerateOptions, ChatMessage } from "../../types";

type Composer = (options: GenerateOptions) => Promise<ChatMessage[]>;

/** Retries only before output is published. The orchestrator owns cross-model fallback. */
export class RetryManager {
    private readonly classifier = new ErrorClassifier();

    constructor(
        private readonly retries = 1,
        private readonly compose: Composer = async options =>
            (await import("../../context/ContextComposer")).contextComposer.compose(options)
    ) {}

    async generate(provider: AIProvider, options: GenerateOptions): Promise<AIResponse> {
        const messages = options.contextPrepared ? options.messages : await this.compose(options);
        for (let attempt = 0; ; attempt++) {
            options.signal?.throwIfAborted();
            try {
                return await provider.generate({ ...options, messages });
            } catch (error) {
                options.signal?.throwIfAborted();
                await this.recover(error, attempt, options.signal);
            }
        }
    }

    async *generateStream(provider: AIProvider, options: GenerateOptions): AsyncGenerator<string> {
        const messages = options.contextPrepared ? options.messages : await this.compose(options);
        let emitted = false;
        for (let attempt = 0; ; attempt++) {
            options.signal?.throwIfAborted();
            try {
                for await (const chunk of provider.generateStream({ ...options, messages })) {
                    options.signal?.throwIfAborted();
                    if (!chunk) continue;
                    emitted = true;
                    yield chunk;
                }
                if (!emitted) throw new SwitchModelError("No visible content generated.");
                return;
            } catch (error) {
                options.signal?.throwIfAborted();
                if (emitted) throw error instanceof StreamInterruptedError ? error : new StreamInterruptedError(error);
                await this.recover(error, attempt, options.signal);
            }
        }
    }

    private async recover(error: unknown, attempt: number, signal?: AbortSignal): Promise<void> {
        if (error instanceof SwitchModelError) throw error;
        const action = this.classifier.classify(error);
        if (action === ErrorAction.Fatal) throw error;
        if (action === ErrorAction.SwitchModel || attempt >= this.retries) {
            throw new SwitchModelError("Model unavailable after bounded recovery.");
        }
        const delay = 250 * 2 ** attempt + Math.floor(Math.random() * 100);
        await new Promise<void>((resolve, reject) => {
            if (signal?.aborted) return reject(signal.reason);
            const onAbort = () => { clearTimeout(timer); reject(signal?.reason); };
            const timer = setTimeout(() => {
                signal?.removeEventListener("abort", onAbort);
                resolve();
            }, delay);
            signal?.addEventListener("abort", onAbort, { once: true });
        });
    }
}
