export class ModelUnavailableError extends Error {
    constructor(
        message = "Model unavailable."
    ) {
        super(message);

        this.name =
            "ModelUnavailableError";
    }
}