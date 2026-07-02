import type { ModelNode } from "../types/ModelNode";
import type { Task } from "../types/Task";
import type { ScoreWeights } from "./ScoreWeights";

export interface UserPreferences {
    preferredProviders?: string[];

    preferredModels?: string[];

    prioritizeSpeed?: boolean;

    prioritizeQuality?: boolean;

    prioritizeCost?: boolean;
}

export interface ScoringContext {
    task: Task;

    candidateModels: ModelNode[];

    weights: ScoreWeights;

    preferences: UserPreferences;
}