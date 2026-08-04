import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class VisionDetector extends BaseDetector {

    readonly id = "vision";

    readonly priority = 95;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        if (
            !context.hasAttachments &&
            context.imageCount === 0
        ) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 1,
                deterministic: false,
                estimatedLatency: 1800,
                estimatedCost: 1,
                task: {},
            };
        }

        return {
            detectorId: this.id,
            matched: true,
            confidence: 1.0,
            priority: this.priority,
            specificity: 1,
            deterministic: false,
            estimatedLatency: 1800,
            estimatedCost: 1,
            task: {
                type: TaskType.VISION,
                capabilities: [
                    Capability.VISION,
                ],
            },
        };

    }

}

export const visionDetector =
    new VisionDetector();