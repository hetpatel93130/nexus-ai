import { Capability } from "../types/Capability";
import type { ModelNode } from "../types/ModelNode";
import { TaskType } from "../types/Task";

import type { Task } from "../types/Task";

export class ContextFilter {
    constructor(private readonly defaultMaxCost?:number) {}
    filter(
        models: ModelNode[],
        task: Task,
    ): ModelNode[] {

        const cap=process.env.NEXUS_MAX_LLM_REQUEST_USD;
        const maxCost=cap===undefined?this.defaultMaxCost:Number(cap);
        return models.filter((model) => {
            if(maxCost!==undefined) {
                const {inputPerMillion,outputPerMillion}=model.pricing;
                if(!Number.isFinite(maxCost)||maxCost<0||inputPerMillion===null||outputPerMillion===null) return false;
                const estimate=(inputPerMillion*task.estimatedTokens + outputPerMillion*(task.estimatedOutputTokens??2048))/1_000_000;
                // Three candidates, two attempts each: conservative LLM-only exposure.
                if(estimate*6>maxCost*(1-(process.env.NEXUS_SEMANTIC_ROUTER_MODEL?0.1:0)-(process.env.NEXUS_NATIVE_TOOL_PLANNER_MODEL?0.1:0)))return false;
            }

            // -------------------------
            // Image Generation
            // -------------------------

            if (
                task.type === TaskType.IMAGE_GENERATION
            ) {
                return model.capabilities.includes(
                    Capability.IMAGE_GENERATION
                );
            }

            // -------------------------
            // Vision
            // -------------------------

            if (
                task.requiresVision &&
                !model.features.vision
            ) {
                return false;
            }

            // -------------------------
            // JSON
            // -------------------------

            if (
                task.requiresJson &&
                !model.features.json
            ) {
                return false;
            }

            // -------------------------
            // Tools
            // -------------------------

            if (
                task.requiresTools &&
                !model.features.tools
            ) {
                return false;
            }

            // -------------------------
            // Streaming
            // -------------------------

            if (
                task.requiresStreaming &&
                !model.features.streaming
            ) {
                return false;
            }

            // -------------------------
            // Context Window
            // -------------------------

            if (
                task.estimatedTokens + (task.estimatedOutputTokens ?? 0) >
                model.limits.contextWindow ||
                (task.estimatedOutputTokens ?? 0) > model.limits.maxOutputTokens
            ) {
                return false;
            }

            return true;
        });
    }
}