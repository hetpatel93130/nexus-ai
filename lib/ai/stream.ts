export function toReadableStream(
    stream: AsyncIterable<string>
): ReadableStream<Uint8Array> {
    const encoder = new TextEncoder();

    return new ReadableStream({
        async start(controller) {
            try {
                for await (const chunk of stream) {
                    controller.enqueue(
                        encoder.encode(chunk)
                    );
                }

                controller.close();
            } catch (error) {
                controller.error(error);
            }
        },
    });
}