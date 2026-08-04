import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class MapsDetector extends BaseDetector {

    readonly id = "maps";

    readonly priority = 85;

    private readonly pattern =
        /(near me|nearby|nearest|directions?|route|navigate|navigation|distance between|how far|restaurants?|restaurant|hotels?|hotel|cafes?|cafe|coffee|hospital|hospitals|atm|atms|bank|banks|petrol pump|gas station|fuel station|airport|airports|railway station|bus station|pharmacy|medical store|mall|shopping mall|supermarket|park|museum|tourist attraction|place to visit)/i;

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