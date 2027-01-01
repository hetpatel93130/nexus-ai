import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class CodingDetector extends BaseDetector {

    readonly id = "coding";

    readonly priority = 80;

    private readonly pattern =
        /\b(code|coding|program|programming|javascript|typescript|python|java|react|next\.?js|node|debug|bug|algorithm|function|class|interface|compile|npm|yarn|pnpm|git|sql|database|binary search|api|refactor|docker|kubernetes|data structure)\b|\bc(?:\+\+|#)(?!\w)/i;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        if (!this.pattern.test(context.prompt)) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 0.9,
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
                type: TaskType.CODE,
                capabilities: [
                    Capability.CODING,
                ],
            },
        };

    }

}

export const codingDetector =
    new CodingDetector();