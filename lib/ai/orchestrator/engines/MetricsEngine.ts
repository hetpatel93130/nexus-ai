import type { ModelNode } from "../types/ModelNode";
import type { RequestMetrics } from "../types/RequestMetrics";

export class MetricsEngine {

    recordSuccess(
        model: ModelNode,
        metrics: RequestMetrics,
    ) {
        const runtime = model.runtime;

        runtime.requests++;
        runtime.successes++;

        runtime.lastSuccess = Date.now();
        runtime.lastUsed = Date.now();

        runtime.latency = metrics.latency;
        if (metrics.timeToFirstToken !== undefined) {
            runtime.averageTimeToFirstToken = runtime.averageTimeToFirstToken === undefined
                ? metrics.timeToFirstToken : runtime.averageTimeToFirstToken * 0.8 + metrics.timeToFirstToken * 0.2;
        }

        runtime.averageLatency =
            runtime.successes === 1
                ? metrics.latency
                : (
                    runtime.averageLatency *
                    (runtime.successes - 1) +
                    metrics.latency
                ) /
                runtime.successes;

        runtime.successRate =
            (runtime.successes / runtime.requests) * 100;
    }

    recordFailure(
        model: ModelNode
    ) {
        const runtime = model.runtime;

        runtime.requests++;
        runtime.failures++;

        runtime.lastFailure = Date.now();

        runtime.successRate =
            (runtime.successes / runtime.requests) * 100;
    }
}