import type { ModelNode } from "../../types/ModelNode";
import type { ScoringContext } from "../ScoringContext";

import { BaseScorePlugin } from "../BaseScorePlugin";
import { RuntimeStatisticsEngine } from "../../engines/RuntimeStatisticsEngine";

const statistics =
    new RuntimeStatisticsEngine();

export class LatencyScore extends BaseScorePlugin {

    readonly name = "Latency";

    protected compute(
        model: ModelNode,
        _context: ScoringContext
    ): number {

        return (
            statistics.getLatencyScore(model) /
            100
        );

    }

    protected reason(
        model: ModelNode,
        _context: ScoringContext,
        value: number
    ): string {

        const latency =
            model.runtime.averageTimeToFirstToken ??
            (model.runtime.averageLatency || model.runtime.latency);

        return `${model.runtime.averageTimeToFirstToken !== undefined ? "Time to first token" : "Latency"} ${latency.toFixed(
            0
        )} ms (${Math.round(
            value * 100
        )}%).`;

    }

}