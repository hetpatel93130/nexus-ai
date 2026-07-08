import type {
    ChatCompletionContentPart,
    ChatCompletionMessageParam,
} from "openai/resources/chat/completions";

import { documentPromptBuilder } from "../../documents/DocumentPromptBuilder";

import type {
    GenerateOptions,
    ImageAttachment,
} from "../../types";

export class MessageBuilder {
    static build(
        options: GenerateOptions
    ): ChatCompletionMessageParam[] {

        const messages: ChatCompletionMessageParam[] = [];

        // Inject document context as a system message.
        if (
            options.documents &&
            options.documents.length > 0
        ) {
            messages.push({
                role: "system",
                content:
                    documentPromptBuilder.build(
                        options.documents
                    ),
            });
        }

        const lastUserIndex =
            options.messages
                .map((message) => message.role)
                .lastIndexOf("user");

        for (
            let i = 0;
            i < options.messages.length;
            i++
        ) {
            const message =
                options.messages[i];

            const content =
                message.role === "user" &&
                    i === lastUserIndex
                    ? this.buildContent(
                        message.content,
                        options.images
                    )
                    : message.content;

            switch (message.role) {
                case "system":
                    messages.push({
                        role: "system",
                        content:
                            typeof content ===
                                "string"
                                ? content
                                : message.content,
                    });
                    break;

                case "assistant":
                    messages.push({
                        role: "assistant",
                        content:
                            typeof content ===
                                "string"
                                ? content
                                : message.content,
                    });
                    break;

                case "user":
                default:
                    messages.push({
                        role: "user",
                        content,
                    });
                    break;
            }
        }

        return messages;
    }

    private static buildContent(
        text: string,
        images?: ImageAttachment[]
    ):
        | string
        | ChatCompletionContentPart[] {

        if (!images?.length) {
            return text;
        }

        const parts: ChatCompletionContentPart[] =
            [
                {
                    type: "text",
                    text,
                },
            ];

        for (const image of images) {
            parts.push({
                type: "image_url",
                image_url: {
                    url: `data:${image.mimeType};base64,${image.data}`,
                },
            });
        }

        return parts;
    }
}