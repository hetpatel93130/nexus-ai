import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class MapsDetector extends BaseDetector {

    readonly id = "maps";

    readonly priority = 85;

    private readonly pattern =
        /\b(?:near me|nearby|nearest|directions? (?:to|from)|route from|navigate to|distance between|how far (?:is|from)|(?:drive|travel) from)\b/i;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        if (!this.pattern.test(context.prompt)) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 1,
                deterministic: true,
                estimatedLatency: 120,
                estimatedCost: 0,
                task: {},
            };
        }

        return {
            detectorId: this.id,
            matched: true,
            confidence: 0.96,
            priority: this.priority,
            specificity: 1,
            deterministic: true,
            estimatedLatency: 120,
            estimatedCost: 0,
            task: {
                type: TaskType.MAPS,
                capabilities: [
                    Capability.MAPS,
                ],
            },
        };

    }

}

export const mapsDetector =
    new MapsDetector();