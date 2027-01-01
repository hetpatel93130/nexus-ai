import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class JsonDetector extends BaseDetector {

    readonly id = "json";

    readonly priority = 70;

    private readonly pattern =
        /\b(?:return|respond|output|format|provide|give)\b.{0,35}\b(?:json|structured output)\b|\b(?:as|in) json\b|\bjson only\b/i;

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
            confidence: 0.96,
            priority: this.priority,
            specificity: 0.95,
            deterministic: false,
            estimatedLatency: 2500,
            estimatedCost: 1,
            task: {
                type: TaskType.CHAT,
                capabilities: [
                    Capability.JSON,
                    Capability.STRUCTURED_OUTPUT,
                ],
                requiresJson: true,
            },
        };

    }

}

export const jsonDetector = new JsonDetector();