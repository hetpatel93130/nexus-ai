import type { ScoreBreakdown } from "../scoring/ScoreBreakdown";
import type { ScoreResult } from "../scoring/ScoreResult";

export interface DecisionTrace {
    /**
     * Selected model.
     */
    modelId: string;

    /**
     * Final weighted score.
     */
    score: number;

    /**
     * Complete scoring result.
     */
    result: ScoreResult;

    /**
     * Score contribution from every plugin.
     */
    breakdown: ScoreBreakdown;

    /**
     * Human-readable explanation.
     */
    reason: string;

    /**
     * Unix timestamp (milliseconds).
     */
    timestamp: number;
}