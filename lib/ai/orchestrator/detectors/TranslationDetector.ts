import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class TranslationDetector extends BaseDetector {

    readonly id = "translation";

    readonly priority = 70;

    private readonly pattern =
        /\b(?:translate|translation|convert to (?:english|hindi|gujarati)|say .+ in (?:english|hindi|gujarati))\b/i;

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
            confidence: 0.97,
            priority: this.priority,
            specificity: 0.95,
            deterministic: false,
            estimatedLatency: 2500,
            estimatedCost: 1,
            task: {
                type: TaskType.TRANSLATION,
                capabilities: [
                    Capability.TRANSLATION,
                ],
            },
        };

    }

}

export const translationDetector =
    new TranslationDetector();