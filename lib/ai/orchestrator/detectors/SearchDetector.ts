import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class SearchDetector extends BaseDetector {

    readonly id = "search";

    readonly priority = 40;

    private readonly searchPattern =
        /\b(?:search (?:the )?(?:web|internet|online)|look up|lookup|browse|research online|latest|breaking news|recent news|current (?:price|news|events|score|rate)|today\s*[’\x27]?s|this week|stock price|share price|live score|exchange rate|flight status|(?:find|best|recommend) .{0,40}(?:restaurants?|hotels?|cafes?|shops?) in)\b/i;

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