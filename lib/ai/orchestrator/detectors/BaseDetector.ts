import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

export abstract class BaseDetector {

    /**
     * Stable detector identifier.
     */
    abstract readonly id: string;

    /**
     * Higher value = higher priority.
     */
    abstract readonly priority: number;

    /**
     * Analyze the request and return an intent candidate.
     */
    abstract detect(
        context: DetectionContext
    ): IntentCandidate;

}