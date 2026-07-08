import type {
    AIResponse,
    GenerateOptions,
} from "../types";
import type { Task } from "../orchestrator/types/Task";

export class CapabilityExecutor {
    async execute(
        _options: GenerateOptions
    ): Promise<AIResponse | null> {
        return null;
    }
}

export const capabilityExecutor =
    new CapabilityExecutor();