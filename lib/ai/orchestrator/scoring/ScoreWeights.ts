export interface ScoreWeights {
    capability: number;

    quality: number;

    health: number;

    latency: number;

    cost: number;

    preference: number;

    thresholds: {
        /**
         * Maximum acceptable latency in milliseconds.
         * Models slower than this receive a score close to 0.
         */
        maxLatency: number;

        /**
         * Minimum acceptable success rate (0-100).
         * Reserved for future scoring logic.
         */
        minSuccessRate: number;
    };
}

export const DEFAULT_SCORE_WEIGHTS: ScoreWeights = {
    capability: 0.35,

    quality: 0.25,

    health: 0.20,

    latency: 0.10,

    cost: 0.05,

    preference: 0.05,

    thresholds: {
        maxLatency: 2000,

        minSuccessRate: 90,
    },
};