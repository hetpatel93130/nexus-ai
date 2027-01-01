import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class SummarizationDetector extends BaseDetector {

    readonly id = "summarization";

    readonly priority = 65;

    private readonly pattern =
        /(summarize|summary|summarise|tldr|brief|condense|shorten|key points|main points|recap)/i;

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
            specificity: 0.9,
            deterministic: false,
            estimatedLatency: 2500,
            estimatedCost: 1,
            task: {
                type: TaskType.SUMMARIZATION,
                capabilities: [
                    Capability.SUMMARIZATION,
                    Capability.LONG_CONTEXT,
                ],
            },
        };

    }

}

export const summarizationDetector =
    new SummarizationDetector();