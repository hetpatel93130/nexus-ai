import type { ModelNode } from "../types/ModelNode";
import type { DecisionTrace } from "./DecisionTrace";
import type { ScoreResult } from "../scoring/ScoreResult";

export interface DecisionResult {

    /**
     * Selected best model.
     */
    model: ModelNode;

    /**
     * Full ranking from best to worst.
     */
    ranked: ScoreResult[];

    /**
     * Decision trace.
     */
    trace: DecisionTrace;

    /**
     * Live routing breakdown.
     */
    routing: {
        capability?: number;

        quality?: number;

        health?: number;

        latency?: number;

        cost?: number;

        preference?: number;

        total: number;

        reason: string;
    };
}