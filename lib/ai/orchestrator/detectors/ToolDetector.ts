import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class ToolDetector extends BaseDetector {

    readonly id = "tool";

    readonly priority = 85;

    private readonly pattern =
        /(tool|function|function calling|tool calling|mcp|agent|workflow|automation)/i;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        if (!this.pattern.test(context.prompt)) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 0.95,
                deterministic: false,
                estimatedLatency: 2500,
                estimatedCost: 1,
                task: {},
            };
        }

        return {
            detectorId: this.id,
            matched: true,
            confidence: 0.95,
            priority: this.priority,
            specificity: 0.95,
            deterministic: false,
            estimatedLatency: 2500,
            estimatedCost: 1,
            task: {
                type: TaskType.CHAT,
                requiresTools: true,
                capabilities: [
                    Capability.TOOL_USE,
                    Capability.FUNCTION_CALLING,
                    Capability.AGENT,
                ],
            },
        };

    }

}

export const toolDetector =
    new ToolDetector();