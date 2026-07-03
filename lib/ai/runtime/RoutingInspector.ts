export interface RoutingInfo {
    provider: string;
    model: string;
    apiModel: string;
    score: number;
    latency?: number;
    fallback: boolean;
}

class RoutingInspector {

    private latest?: RoutingInfo;

    set(info: RoutingInfo) {
        this.latest = info;
    }

    get() {
        return this.latest;
    }

    clear() {
        this.latest = undefined;
    }

}

export const routingInspector =
    new RoutingInspector();