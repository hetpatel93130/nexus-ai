import { ModelUnavailableError } from "./errors/ModelUnavailableError";
import { StreamInterruptedError } from "./StreamInterruptedError";

export enum ErrorAction {
    Retry = "retry",
    SwitchModel = "switch-model",
    Fatal = "fatal",
}

export class ErrorClassifier {
    classify(error: unknown): ErrorAction {
        if (error instanceof ModelUnavailableError) return ErrorAction.SwitchModel;
        if (error instanceof StreamInterruptedError) return ErrorAction.Fatal;
        const details = error && typeof error === "object" ? error as {
            status?: number; code?: string; name?: string; message?: string;
        } : {};
        const message = (details.message ?? String(error)).toLowerCase();
        const status = details.status;
        if (details.name === "AbortError" || details.code === "ABORT_ERR") return ErrorAction.Fatal;
        if (status === 401 || status === 403 || status === 402) return ErrorAction.Fatal;
        if (status === 404 || status === 429) return ErrorAction.SwitchModel;
        if (status === 408 || (typeof status === "number" && status >= 500)) return ErrorAction.Retry;
        if (/\b(?:model unavailable|model overloaded|no endpoints found|endpoint not found|model not found|unknown model|invalid model|unsupported model|context length|maximum context|token limit)\b/.test(message)) {
            return ErrorAction.SwitchModel;
        }
        // Ordinary bad requests and authorization errors are not model outages.
        if (status !== undefined) return ErrorAction.Fatal;
        if (/timeout|timed out|network|connection|socket|econnreset|fetch failed/.test(message)) {
            return ErrorAction.Retry;
        }
        if (/rate limit|resource_exhausted|too many requests/.test(message)) return ErrorAction.SwitchModel;
        return ErrorAction.Fatal;
    }
}
