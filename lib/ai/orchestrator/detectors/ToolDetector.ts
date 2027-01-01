import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class ToolDetector extends BaseDetector {

    readonly id = "tool";

    readonly priority = 60;

    private readonly pattern =
        /\b(?:use (?:a |the )?tool|call (?:a |the )?tool|function calling|tool calling|invoke (?:a |the )?tool)\b/i;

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