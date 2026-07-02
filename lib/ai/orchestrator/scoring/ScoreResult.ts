import type { ScoreBreakdown } from "./ScoreBreakdown";

export interface ScoreResult {
    modelId: string;

    total: number;

    breakdown: ScoreBreakdown;
}