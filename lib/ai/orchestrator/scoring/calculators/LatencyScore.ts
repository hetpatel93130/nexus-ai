import type { ModelNode } from "../../types/ModelNode";
import type { ScoringContext } from "../ScoringContext";
import { BaseScorePlugin } from "../BaseScorePlugin";

export class LatencyScore extends BaseScorePlugin {
    readonly name = "Latency";

    protected compute(
        model: ModelNode,
        context: ScoringContext
    ): number {
        const latency = model.runtime.latency;

        const maxLatency =
            context.weights.thresholds.maxLatency;

        if (latency <= 0) {
            return 1;
        }

        return Math.max(
            0,
            Math.min(
                1,
                1 - latency / maxLatency
            )
        );
    }

    protected reason(
        model: ModelNode,
        _context: ScoringContext,
        value: number
    ): string {
        return `Latency ${model.runtime.latency} ms (${Math.round(
            value * 100
        )}%).`;
    }
}