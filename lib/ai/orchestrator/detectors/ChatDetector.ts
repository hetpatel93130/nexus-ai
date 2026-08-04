import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class ChatDetector extends BaseDetector {

    readonly id = "chat";

    readonly priority = 1;

    detect(
        _context: DetectionContext
    ): IntentCandidate {

        return {
            detectorId: this.id,
            matched: true,
            confidence: 0.10,
            priority: this.priority,
            specificity: 0.10,
            deterministic: false,
            estimatedLatency: 2500,
            estimatedCost: 1,
            task: {
                type: TaskType.CHAT,
                capabilities: [
                    Capability.CHAT,
                    Capability.STREAMING,
                ],
            },
        };

    }

}

export const chatDetector = new ChatDetector();