import type { Task } from "./types/Task";

export interface IntentCandidate {

    /**
     * Unique detector identifier.
     */
    detectorId: string;

    /**
     * Detector matched.
     */
    matched: boolean;

    /**
     * Confidence (0–1)
     */
    confidence: number;

    /**
     * Higher priority wins when confidence is close.
     */
    priority: number;

    /**
     * How specific this intent is.
     */
    specificity: number;

    /**
     * True if deterministic execution is possible.
     *
     * Example:
     * Calculator
     * Weather
     * Currency
     */
    deterministic: boolean;

    /**
     * Estimated execution latency (ms)
     */
    estimatedLatency: number;

    /**
     * Estimated execution cost.
     *
     * 0 = local
     * >0 = external/API
     */
    estimatedCost: number;

    /**
     * Partial task proposed by detector.
     */
    task: Partial<Task>;

    /**
     * Detector-specific metadata.
     */
    metadata?: unknown;

}