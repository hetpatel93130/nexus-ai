import type { ModelNode } from "../types/ModelNode";

export class RuntimeStatisticsEngine {

    getHealthScore(model: ModelNode): number {

        const runtime = model.runtime;

        let score = runtime.requests === 0 ? 85 : runtime.successRate;

        score -= runtime.consecutiveFailures * 5;

        return Math.max(0, Math.min(100, score));
    }

    getLatencyScore(model: ModelNode): number {

        const latency =
            model.runtime.averageTimeToFirstToken ??
            (model.runtime.averageLatency ||
            model.runtime.latency);

        if (model.runtime.successes === 0) return 70;
        if (latency <= 200) return 100;
        if (latency <= 500) return 95;
        if (latency <= 1000) return 85;
        if (latency <= 2000) return 70;

        return 50;
    }

    getReliabilityScore(model: ModelNode): number {

        return model.runtime.successRate;
    }

    isAvailable(model: ModelNode): boolean {

        const runtime = model.runtime;

        if (!runtime.enabled) return false;

        if (!runtime.healthy) return false;

        if (
            runtime.cooldownUntil &&
            runtime.cooldownUntil > Date.now()
        ) {
            return false;
        }

        return true;
    }
}