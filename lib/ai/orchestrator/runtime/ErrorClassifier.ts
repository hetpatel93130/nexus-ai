export enum ErrorAction {
    Retry = "retry",
    SwitchModel = "switch-model",
    Fatal = "fatal",
}

export class ErrorClassifier {
    classify(error: unknown): ErrorAction {
        const message =
            error instanceof Error
                ? error.message.toLowerCase()
                : JSON.stringify(error).toLowerCase();

        if (
            message.includes("429") ||
            message.includes("resource_exhausted") ||
            message.includes("quota") ||
            message.includes("rate limit")
        ) {
            return ErrorAction.SwitchModel;
        }

        if (
            message.includes("timeout") ||
            message.includes("503") ||
            message.includes("502") ||
            message.includes("network") ||
            message.includes("connection")
        ) {
            return ErrorAction.Retry;
        }

        return ErrorAction.Fatal;
    }
}