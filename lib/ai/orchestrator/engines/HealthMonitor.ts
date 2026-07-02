import type { ProviderHealth } from "../types/ProviderHealth";

export class HealthMonitor {
    private readonly health =
        new Map<string, ProviderHealth>();

    register(
        health: ProviderHealth
    ) {
        this.health.set(
            health.provider,
            health
        );
    }

    success(
        provider: string,
        latency: number
    ) {
        const item =
            this.health.get(provider);

        if (!item) return;

        item.healthy = true;
        item.failures = 0;
        item.latency = latency;
        item.lastSuccess = Date.now();
        item.cooldownUntil = 0;
    }

    failure(
        provider: string
    ) {
        const item =
            this.health.get(provider);

        if (!item) return;

        item.failures++;

        item.lastFailure = Date.now();

        if (item.failures >= 3) {
            item.healthy = false;

            item.cooldownUntil =
                Date.now() + 60000;
        }
    }

    isAvailable(
        provider: string
    ) {
        const item =
            this.health.get(provider);

        if (!item) return false;

        if (
            item.cooldownUntil &&
            Date.now() >
            item.cooldownUntil
        ) {
            item.healthy = true;
            item.failures = 0;
            item.cooldownUntil = 0;
        }

        return item.healthy;
    }

    get(provider: string) {
        return this.health.get(provider);
    }

    getAll() {
        return Array.from(
            this.health.values()
        );
    }
}