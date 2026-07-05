import { Capability } from "../types/Capability";
import { Provider } from "../types/Provider";

import {
    createModel,
    type CreateModelOptions,
} from "./ModelFactory";

type OpenRouterModelOptions =
    Omit<
        CreateModelOptions,
        | "provider"
        | "capabilities"
        | "features"
    > & {
        vision?: boolean;

        imageGeneration?: boolean;
    };

export function createOpenRouterModel(
    options: OpenRouterModelOptions
) {
    const vision = options.vision ?? false;

    const imageGeneration =
        options.imageGeneration ?? false;

    const capabilities = [
        Capability.CHAT,
        Capability.REASONING,
        Capability.CODING,
        Capability.MATHEMATICS,
        Capability.STREAMING,
        Capability.JSON,
        Capability.FUNCTION_CALLING,
    ];

    if (vision) {
        capabilities.push(
            Capability.VISION,
            Capability.IMAGE_UNDERSTANDING,
            Capability.MULTIMODAL
        );
    }

    if (imageGeneration) {
        capabilities.push(
            Capability.IMAGE_GENERATION,
            Capability.MULTIMODAL
        );
    }

    return createModel({
        ...options,

        provider: Provider.OPENROUTER,

        capabilities,

        features: {
            streaming: true,
            vision,
            functionCalling: true,
            json: true,
            tools: true,
        },
    });
}