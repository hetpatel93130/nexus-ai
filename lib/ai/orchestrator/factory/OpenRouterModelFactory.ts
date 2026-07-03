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
    >;

export function createOpenRouterModel(
    options: OpenRouterModelOptions
) {
    return createModel({
        ...options,

        provider: Provider.OPENROUTER,

        capabilities: [
            Capability.CHAT,
            Capability.REASONING,
            Capability.CODING,
            Capability.MATHEMATICS,
            Capability.STREAMING,
            Capability.JSON,
            Capability.FUNCTION_CALLING,
        ],

        features: {
            streaming: true,
            vision: false,
            functionCalling: true,
            json: true,
            tools: true,
        },
    });
}