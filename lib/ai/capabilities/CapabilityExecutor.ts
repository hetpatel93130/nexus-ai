import { imageGenerationExecutor } from "./executors/ImageGenerationExecutor";
import { searchExecutor } from "./executors/SearchExecutor";
import { weatherExecutor } from "./executors/WeatherExecutor";
import { TaskType } from "../orchestrator/types/Task";
import { Capability } from "../orchestrator/types/Capability";
import { mapsExecutor } from "./executors/MapsExecutor";
import { calculatorExecutor } from "./executors/CalculatorExecutor";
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

            case TaskType.MATH: {

                if (
                    task.capabilities.includes(
                        Capability.CALCULATOR
                    )
                ) {

                    const lastUserMessage =
                        [...options.messages]
                            .reverse()
                            .find(
                                message => message.role === "user"
                            );

                    const expression =
                        lastUserMessage?.content.trim() ?? "";

                    return await calculatorExecutor.execute(
                        expression
                    );
                }

                return null;
            }

            // 👇 ADD THIS WHOLE BLOCK HERE
            case TaskType.SEARCH: {

                const lastUserMessage =
                    [...options.messages]
                        .reverse()
                        .find(message => message.role === "user");

                const query =
                    lastUserMessage?.content.trim() ?? "";

                if (
                    task.capabilities.includes(
                        Capability.WEATHER
                    )
                ) {
                    return await weatherExecutor.execute(
                        task.metadata?.weather
                    );
                }

              

                return await searchExecutor.execute(
                    query
                );
            }
            case TaskType.MAPS: {

                const lastUserMessage =
                    [...options.messages]
                        .reverse()
                        .find(message => message.role === "user");

                const query =
                    lastUserMessage?.content.trim() ?? "";

                return await mapsExecutor.execute(
                    query,
                    options.location
                );
            }

            default:
                return null;
        }
    }
}

export const capabilityExecutor =
    new CapabilityExecutor();