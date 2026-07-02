export interface ScoreBreakdownItem {
    /**
     * Plugin name
     * Example:
     * Capability
     * Health
     * Latency
     */
    name: string;

    /**
     * Score contributed by this plugin.
     */
    score: number;

    /**
     * Human readable explanation.
     */
    reason: string;
}

export interface ScoreBreakdown {
    modelId: string;

    total: number;

    items: ScoreBreakdownItem[];
}

export function createBreakdown(
    modelId: string
): ScoreBreakdown {
    return {
        modelId,
        total: 0,
        items: [],
    };
}