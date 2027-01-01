import { StreamInterruptedError } from "./orchestrator/runtime/StreamInterruptedError";

export type StreamEvent =
    | { type: "routing"; data: unknown }
    | { type: "status"; data: string }
    | { type: "token"; data: string }
    | { type: "image"; data: { imageUrl?: string; imageBase64?: string; imageMediaType?: string; revisedPrompt?: string } }
    | { type: "done" }
    | { type: "error"; data: string };

export function toReadableStream(
    stream: AsyncIterable<string | StreamEvent>,
    onCancel?: (reason: unknown) => void
): ReadableStream<Uint8Array> {
    const encoder = new TextEncoder();
    const iterator = stream[Symbol.asyncIterator]();
    const encode = (event: StreamEvent) => encoder.encode(JSON.stringify(event) + "\n");
    let finished = false;
    return new ReadableStream({
        async pull(controller) {
            if (finished) return;
            try {
                const next = await iterator.next();
                if (finished) return;
                const event: StreamEvent = next.done ? { type: "done" }
                    : typeof next.value === "string" ? { type: "token", data: next.value } : next.value;
                controller.enqueue(encode(event));
                if (next.done || event.type === "done" || event.type === "error") {
                    finished = true;
                    controller.close();
                    await iterator.return?.();
                }
            } catch (error) {
                if (finished) return;
                finished = true;
                controller.enqueue(encode({
                    type: "error",
                    data: error instanceof StreamInterruptedError
                        ? error.message : "Nexus could not complete this request. Please try again.",
                }));
                controller.close();
                await iterator.return?.().catch(() => undefined);
            }
        },
        async cancel(reason) {
            finished = true;
            onCancel?.(reason);
            await iterator.return?.().catch(() => undefined);
        },
    });
}
