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
        runtime.consecutiveFailures = 0;

        runtime.lastSuccess = Date.now();
        runtime.lastUsed = Date.now();

        runtime.latency = metrics.latency;

        runtime.averageLatency =
            runtime.averageLatency === 0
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
        runtime.consecutiveFailures++;

        runtime.lastFailure = Date.now();

        runtime.successRate =
            (runtime.successes / runtime.requests) * 100;
    }
}