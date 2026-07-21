import { imageGenerationExecutor } from "./executors/ImageGenerationExecutor";
import { searchExecutor } from "./executors/SearchExecutor";
import { TaskType } from "../orchestrator/types/Task";
import { mapsExecutor } from "./executors/MapsExecutor";
import type {
    AIResponse,
    GenerateOptions,
} from "../types";

import type { Task } from "../orchestrator/types/Task";

export class CapabilityExecutor {
    async execute(
        options: GenerateOptions,
        task: Task
    ): Promise<AIResponse | null> {

        switch (task.type) {

            case TaskType.IMAGE_GENERATION: {

                const prompt =
                    options.messages.at(-1)?.content.trim() ?? "";

                const result =
                    await imageGenerationExecutor.execute({
                        prompt,
                    });

                return {
                    text: "",

                    imageUrl: result.url,

                    imageBase64: result.b64,

                    revisedPrompt:
                        result.revisedPrompt,

                    metadata: {
                        provider: "openai",
                        model: "GPT Image 1",
                        apiModel: "gpt-image-1",
                    },
                };
            }

            // 👇 ADD THIS WHOLE BLOCK HERE
            case TaskType.SEARCH: {
                console.log("✅ SEARCH CAPABILITY EXECUTED");

                const lastUserMessage =
                    [...options.messages]
                        .reverse()
                        .find(message => message.role === "user");

                const query = lastUserMessage?.content.trim() ?? "";

                return await searchExecutor.execute(query);
            }
            case TaskType.MAPS: {

                const lastUserMessage =
                    [...options.messages]
                        .reverse()
                        .find(message => message.role === "user");

                const query =
                    lastUserMessage?.content.trim() ?? "";

                return await mapsExecutor.execute(query);
            }

            default:
                return null;
        }
    }
}

export const capabilityExecutor =
    new CapabilityExecutor();