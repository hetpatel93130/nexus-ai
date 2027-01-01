import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class CreativeDetector extends BaseDetector {

    readonly id = "creative";

    readonly priority = 20;

    private readonly pattern =
        /(story|poem|essay|blog|linkedin|caption|tweet|creative|script|novel|lyrics|brainstorm|marketing|startup idea|brand name|slogan)/i;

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
            confidence: 0.90,
            priority: this.priority,
            specificity: 0.9,
            deterministic: false,
            estimatedLatency: 2500,
            estimatedCost: 1,
            task: {
                type: TaskType.CREATIVE,
                capabilities: [
                    Capability.CREATIVE_WRITING,
                ],
            },
        };

    }

}

export const creativeDetector =
    new CreativeDetector();