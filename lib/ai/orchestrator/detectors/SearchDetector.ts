import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class SearchDetector extends BaseDetector {

    readonly id = "search";

    readonly priority = 40;

    private readonly searchPattern =
        /\b(search|look up|lookup|find|who is|what is|when did|where is|latest|news|recent|current|today|this week)\b/i;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        if (!this.searchPattern.test(context.prompt)) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 0.6,
                deterministic: false,
                estimatedLatency: 2500,
                estimatedCost: 1,
                task: {},
            };
        }

        return {
            detectorId: this.id,
            matched: true,
            confidence: 0.90,
            priority: this.priority,
            specificity: 0.7,
            deterministic: false,
            estimatedLatency: 2500,
            estimatedCost: 1,
            task: {
                type: TaskType.SEARCH,
                capabilities: [
                    Capability.SEARCH,
                ],
            },
        };

    }

}

export const searchDetector =
    new SearchDetector();