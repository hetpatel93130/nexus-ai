/** A visible response has started. Never append a restarted model response to it. */
export class StreamInterruptedError extends Error {
    constructor(cause?: unknown) {
        super("The response was interrupted. Please regenerate to try again.", { cause });
        this.name = "StreamInterruptedError";
    }
}
