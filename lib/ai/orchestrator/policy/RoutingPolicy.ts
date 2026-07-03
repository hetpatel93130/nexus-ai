export interface RoutingPolicy {

    capabilityWeight: number;

    qualityWeight: number;

    healthWeight: number;

    latencyWeight: number;

    costWeight: number;

    contextWeight: number;

    preferenceWeight: number;
}