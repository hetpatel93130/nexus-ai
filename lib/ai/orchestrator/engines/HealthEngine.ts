import type { ModelNode } from "../types/ModelNode";

export class HealthEngine {

    /**
     * 2 minutes
     */
    private static readonly COOLDOWN_MS =
        2 * 60 * 1000;

    markSuccess(
        model: ModelNode,
        latency: number
    ): void {

        const runtime =
            model.runtime;

        runtime.lastSuccess =
            Date.now();

        runtime.lastUsed =
            Date.now();

        runtime.latency =
            latency;

        runtime.healthy = true;

        runtime.consecutiveFailures = 0;

        runtime.cooldownUntil = undefined;
    }

    markFailure(
        model: ModelNode
    ): void {

        const runtime =
            model.runtime;

        runtime.lastFailure =
            Date.now();

        runtime.consecutiveFailures++;

        if (
            runtime.consecutiveFailures >= 3
        ) {

            runtime.healthy = false;

            runtime.cooldownUntil =
                Date.now() +
                HealthEngine.COOLDOWN_MS;
        }

    }

    refresh(
        model: ModelNode
    ): void {

        const runtime =
            model.runtime;

        if (
            runtime.healthy ||
            !runtime.cooldownUntil
        ) {
            return;
        }

        if (
            Date.now() >=
            runtime.cooldownUntil
        ) {

            runtime.healthy = true;

            runtime.consecutiveFailures = 0;

            runtime.cooldownUntil = undefined;
        }

    }

    refreshAll(
        models: ModelNode[]
    ): void {

        for (const model of models) {

            this.refresh(model);

        }

    }

    recover(
        model: ModelNode
    ): void {

        const runtime =
            model.runtime;

        runtime.healthy = true;

        runtime.consecutiveFailures = 0;

        runtime.cooldownUntil = undefined;

        runtime.lastSuccess =
            Date.now();

    }

}