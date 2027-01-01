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

        if ((options.images?.length || options.documents?.length) && task.type !== TaskType.IMAGE_GENERATION) {
            return null; // Preserve attachments for model understanding; tool chaining comes in the next phase.
        }
        switch (task.type) {

            case TaskType.IMAGE_GENERATION: {
                if(options.imageAdmission!==true)throw new Error("Image generation requires a reserved image allowance.");

                if (process.env.NEXUS_IMAGE_GENERATION_ENABLED !== "true") {
                    return { text: "Image generation is not enabled yet.",
                        metadata: { provider: "nexus", model: "Image generation", apiModel: "disabled" } };
                }
                if (options.images?.length || options.documents?.length) {
                    return { text: "Image editing with attachments is not supported by the current image generator.",
                        metadata: { provider: "nexus", model: "Image generation", apiModel: "unsupported" } };
                }
                const prompt = task.prompt.trim();
                const result = await imageGenerationExecutor.execute({ prompt, signal: options.signal });

                return {
                    text: "",

                    imageUrl: result.url,

                    imageBase64: result.b64,
                    imageMediaType: result.mediaType,

                    revisedPrompt:
                        result.revisedPrompt,

                    metadata: {
                        provider: result.provider ?? "openai",
                        model: result.apiModel ?? "Image generator",
                        apiModel: result.apiModel ?? "image-generator",
                        imageActualCostUSD: result.actualCostUSD,
                        imageMediaType: result.mediaType,
                        imageQuoteUSD: result.quotedCostUSD,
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
                        expression, options.signal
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

                const query = task.prompt.trim();

                if (
                    task.capabilities.includes(
                        Capability.WEATHER
                    )
                ) {
                    if (!task.metadata?.weather?.location) {
                        return { text: "Which city or location would you like the weather for?",
                            metadata: { provider: "nexus", model: "Weather clarification", apiModel: "weather" } };
                    }
                    return await weatherExecutor.execute(task.metadata.weather, options.signal);
                }

              

                return await searchExecutor.execute(query, options.signal);
            }
            case TaskType.MAPS: {

                const lastUserMessage =
                    [...options.messages]
                        .reverse()
                        .find(message => message.role === "user");

                const query = task.prompt.trim();

                return await mapsExecutor.execute(
                    query,
                    options.location, options.signal
                );
            }

            default:
                return null;
        }
    }
}

export const capabilityExecutor =
    new CapabilityExecutor();