import type { Task } from "./types/Task";
import type { IntentCandidate } from "./IntentCandidate";

export class DecisionEngine {
    choose(
        detections: IntentCandidate[]
    ): Partial<Task> | null {

        const matches = detections
            .filter(d => d.matched)
            .sort((a, b) => {

                // 1. Highest priority wins
                if (a.priority !== b.priority) {
                    return b.priority - a.priority;
                }

                // 2. More specific intent wins
                if (a.specificity !== b.specificity) {
                    return b.specificity - a.specificity;
                }

                // 3. Higher confidence
                if (a.confidence !== b.confidence) {
                    return b.confidence - a.confidence;
                }

                // 4. Deterministic executors preferred
                if (a.deterministic !== b.deterministic) {
                    return a.deterministic ? -1 : 1;
                }

                return 0;
            });

        return matches.length ? matches[0].task : null;
    }
}

export const decisionEngine = new DecisionEngine();