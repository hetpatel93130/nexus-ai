
import { ModelUnavailableError } from "./errors/ModelUnavailableError";
export enum ErrorAction {
    Retry = "retry",
    SwitchModel = "switch-model",
    Fatal = "fatal",
}

export class ErrorClassifier {
    classify(error: unknown): ErrorAction {

        if (error instanceof ModelUnavailableError) {
            return ErrorAction.SwitchModel;
        }
        const message = (
            error instanceof Error
                ? error.message
                : JSON.stringify(error)
        ).toLowerCase();

        console.log("🔍 ErrorClassifier:", message);

        // =====================================================
        // Switch to another model
        // =====================================================

        if (

            // Credits / Billing
            message.includes("402") ||
            message.includes("payment required") ||
            message.includes("more credits") ||
            message.includes("insufficient credits") ||

            // Rate limits
            message.includes("429") ||
            message.includes("resource_exhausted") ||
            message.includes("quota") ||
            message.includes("rate limit") ||

            // Model unavailable
            message.includes("model unavailable") ||
            message.includes("model overloaded") ||

            // OpenRouter
            // OpenRouter
            message.includes("404") ||
            message.includes("400") ||

            message.includes("no endpoints found") ||
            message.includes("endpoint not found") ||

            message.includes("not found") ||
            message.includes("unknown model") ||
            message.includes("model not found") ||

            message.includes("invalid model") ||
            message.includes("not a valid model id") ||
            message.includes("does not exist") ||
            message.includes("unsupported model") ||
            message.includes("deprecated") ||
            message.includes("retired") ||
            // Provider unavailable
            message.includes("provider unavailable") ||
            message.includes("provider offline") ||

            // Context
            message.includes("context length") ||
            message.includes("maximum context") ||
            message.includes("token limit") ||

            // Safety
            message.includes("unsupported model")
        ) {
            return ErrorAction.SwitchModel;
        }

        // =====================================================
        // Retry same model
        // =====================================================

        if (
            message.includes("timeout") ||
            message.includes("timed out") ||

            message.includes("500") ||
            message.includes("502") ||
            message.includes("503") ||
            message.includes("504") ||

            message.includes("network") ||
            message.includes("connection") ||
            message.includes("socket") ||
            message.includes("econnreset") ||
            message.includes("fetch failed")
        ) {
            return ErrorAction.Retry;
        }

        // =====================================================
        // Fatal
        // =====================================================

        if (
            message.includes("401") ||
            message.includes("unauthorized") ||
            message.includes("invalid api key") ||
            message.includes("forbidden")
        ) {
            return ErrorAction.Fatal;
        }

        return ErrorAction.Fatal;
    }
}