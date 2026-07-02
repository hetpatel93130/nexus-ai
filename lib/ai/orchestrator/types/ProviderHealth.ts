export interface ProviderHealth {
    provider: string;

    healthy: boolean;

    latency: number;

    failures: number;

    successRate: number;

    cooldownUntil: number;

    lastSuccess?: number;

    lastFailure?: number;
}

export function createHealth(
    provider: string
): ProviderHealth {
    return {
        provider,

        healthy: true,

        latency: 0,

        failures: 0,

        successRate: 100,

        cooldownUntil: 0,

        lastSuccess: undefined,

        lastFailure: undefined,
    };
}