import { TaskType, type Task } from "../types/Task";

import type { RoutingPolicy } from "./RoutingPolicy";

export class PolicyEngine {

    resolve(
        task: Task
    ): RoutingPolicy {

        if (task.risk === "high" || task.complexity === "complex") {
            return {
                capabilityWeight:0.25,qualityWeight:0.40,healthWeight:0.20,
                latencyWeight:0.05,costWeight:0.05,contextWeight:0.05,preferenceWeight:0,
            };
        }
        if (task.type===TaskType.CHAT && task.complexity==="simple") {
            return {
                capabilityWeight:0.15,qualityWeight:0.10,healthWeight:0.20,
                latencyWeight:0.25,costWeight:0.25,contextWeight:0.05,preferenceWeight:0,
            };
        }
        switch (task.type) {
            case TaskType.CHAT:

                return {
                    capabilityWeight: 0.20,
                    qualityWeight: 0.15,
                    healthWeight: 0.20,
                    latencyWeight: 0.10,
                    costWeight: 0.30,
                    contextWeight: 0.05,
                    preferenceWeight: 0,
                };

            case TaskType.CODE:

                return {
                    capabilityWeight: 0.35,
                    qualityWeight: 0.25,
                    healthWeight: 0.20,
                    latencyWeight: 0.10,
                    costWeight: 0.05,
                    contextWeight: 0.05,
                    preferenceWeight: 0,
                };

            case TaskType.REASONING:

                return {
                    capabilityWeight: 0.30,
                    qualityWeight: 0.30,
                    healthWeight: 0.20,
                    latencyWeight: 0.05,
                    costWeight: 0.05,
                    contextWeight: 0.10,
                    preferenceWeight: 0,
                };

            case TaskType.MATH:

                return {
                    capabilityWeight: 0.30,
                    qualityWeight: 0.30,
                    healthWeight: 0.20,
                    latencyWeight: 0.05,
                    costWeight: 0.05,
                    contextWeight: 0.10,
                    preferenceWeight: 0,
                };

            case TaskType.CREATIVE:

                return {
                    capabilityWeight: 0.20,
                    qualityWeight: 0.35,
                    healthWeight: 0.15,
                    latencyWeight: 0.10,
                    costWeight: 0.05,
                    contextWeight: 0.05,
                    preferenceWeight: 0.10,
                };

            default:

                return {
                    capabilityWeight: 0.35,
                    qualityWeight: 0.25,
                    healthWeight: 0.20,
                    latencyWeight: 0.10,
                    costWeight: 0.05,
                    contextWeight: 0.05,
                    preferenceWeight: 0,
                };
        }
    }
}