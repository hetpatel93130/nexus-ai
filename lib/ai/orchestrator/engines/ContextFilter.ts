import type { ModelNode } from "../types/ModelNode";
import type { Task } from "../types/Task";

export class ContextFilter {

    filter(
        models: ModelNode[],
        task: Task,
    ): ModelNode[] {

        return models.filter(model => {

            if (
                task.requiresVision &&
                !model.features.vision
            ) {
                return false;
            }

            if (
                task.requiresJson &&
                !model.features.json
            ) {
                return false;
            }

            if (
                task.requiresTools &&
                !model.features.tools
            ) {
                return false;
            }

            if (
                task.requiresStreaming &&
                !model.features.streaming
            ) {
                return false;
            }

            if (
                task.estimatedTokens >
                model.limits.contextWindow
            ) {
                return false;
            }

            return true;
        });

    }

}