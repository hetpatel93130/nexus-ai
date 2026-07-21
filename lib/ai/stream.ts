export type StreamEvent =
    | {
        type: "routing";
        data: unknown;
    }
    | {
        type: "status";
        data: string;
    }
    | {
        type: "token";
        data: string;
    }
    | {
        type: "image";
        data: {
            imageUrl?: string;
            imageBase64?: string;
            revisedPrompt?: string;
        };
    }
    | {
        type: "done";
    }
    | {
        type: "error";
        data: string;
    };

export function toReadableStream(
    stream: AsyncIterable<string | StreamEvent>
): ReadableStream<Uint8Array> {

    const encoder =
        new TextEncoder();

    return new ReadableStream({

        async start(controller) {

            try {

                for await (const chunk of stream) {

                    if (
                        typeof chunk === "string"
                    ) {

                        controller.enqueue(
                            encoder.encode(
                                JSON.stringify({
                                    type: "token",
                                    data: chunk,
                                }) + "\n"
                            )
                        );

                        continue;
                    }

                    controller.enqueue(
                        encoder.encode(
                            JSON.stringify(chunk) +
                            "\n"
                        )
                    );

                }

                controller.enqueue(
                    encoder.encode(
                        JSON.stringify({
                            type: "done",
                        }) + "\n"
                    )
                );

                controller.close();

            } catch (error) {

                controller.enqueue(
                    encoder.encode(
                        JSON.stringify({
                            type: "error",
                            data:
                                error instanceof Error
                                    ? error.message
                                    : "Unknown error",
                        }) + "\n"
                    )
                );

                controller.close();

            }

        },

    });

}