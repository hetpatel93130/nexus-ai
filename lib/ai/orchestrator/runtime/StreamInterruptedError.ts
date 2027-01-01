/** A visible response has started. Never append a restarted model response to it. */
export class StreamInterruptedError extends Error {
    constructor(cause?: unknown) {
        super("The response was interrupted. Please regenerate to try again.", { cause });
        this.name = "StreamInterruptedError";
    }
}

export class OutputLimitError extends StreamInterruptedError {
    constructor() {
        super();
        this.name="OutputLimitError";
        this.message="The response reached its output limit. Ask Nexus to continue.";
    }
}
