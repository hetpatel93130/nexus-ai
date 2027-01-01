import type { ModelNode } from "../types/ModelNode";
import { PrismaRuntimeRepository, type RouteLease, type RuntimeRepository } from "./RuntimeRepository";

export interface ScheduledAttempt {model:RouteLease;provider:RouteLease}
export class ProviderScheduler {
    private readonly blockedProviders=new Map<string,number>();
    constructor(private readonly repository:RuntimeRepository|undefined =
        process.env.DATABASE_URL && process.env.NEXUS_SHARED_HEALTH!=="false" ? new PrismaRuntimeRepository():undefined) {}
    private modelKey(model:ModelNode){return `model:${model.provider}:${model.apiModel}`;}
    private providerKey(model:ModelNode){return `provider:${model.provider}`;}

    async refresh(models:ModelNode[]) {
        if(!this.repository)return;
        try {
            const states=await this.repository.snapshots([...new Set(models.flatMap(model=>[this.modelKey(model),this.providerKey(model)]))]);
            const map=new Map(states.map(state=>[state.key,state]));
            for(const model of models) {
                const provider=map.get(this.providerKey(model));
                if(provider?.cooldownUntil)this.blockedProviders.set(model.provider,provider.cooldownUntil.getTime());
                else this.blockedProviders.delete(model.provider);
                const state=map.get(this.modelKey(model));
                if(!state)continue;
                const runtime=model.runtime;
                runtime.requests=state.requests;
                runtime.successes=state.successes;
                runtime.failures=state.requests-state.successes;
                runtime.successRate=state.requests?100*state.successes/state.requests:100;
                runtime.consecutiveFailures=state.consecutiveFailures;
                runtime.averageLatency=state.averageLatency;
                runtime.averageTimeToFirstToken=state.averageFirstToken??undefined;
                // Keep active local probe ownership; shared acquire is the final gate.
                if(!runtime.probeInFlight) {
                    runtime.cooldownUntil=state.cooldownUntil?.getTime();
                    runtime.healthy=!state.cooldownUntil||state.cooldownUntil.getTime()<=Date.now();
                    runtime.halfOpen=Boolean(state.cooldownUntil&&runtime.healthy);
                }
            }
        } catch { /* local circuit and metrics remain available if telemetry storage is degraded */ }
    }

    available(model:ModelNode){return (this.blockedProviders.get(model.provider)??0)<=Date.now();}

    async acquire(model:ModelNode):Promise<ScheduledAttempt|null> {
        if(!this.available(model))return null;
        const local={model:{allowed:true},provider:{allowed:true}};
        if(!this.repository)return local;
        let provider:RouteLease|undefined;
        try {
            provider=await this.repository.acquire(this.providerKey(model),new Date());
            if(!provider.allowed)return null;
            const modelLease=await this.repository.acquire(this.modelKey(model),new Date());
            if(!modelLease.allowed) {await this.repository.release(this.providerKey(model),provider);return null;}
            return {provider,model:modelLease};
        } catch {
            if(provider)await this.repository.release(this.providerKey(model),provider).catch(()=>undefined);
            // Admission quotas fail closed; telemetry is best effort.
            return local;
        }
    }
    async success(model:ModelNode,attempt:ScheduledAttempt,latency:number,first?:number) {
        this.blockedProviders.delete(model.provider);
        if(!this.repository)return;
        await Promise.allSettled([
            this.repository.success(this.modelKey(model),attempt.model,latency,first),
            this.repository.success(this.providerKey(model),attempt.provider,latency,first),
        ]);
    }
    async failure(model:ModelNode,attempt:ScheduledAttempt,scope:"model"|"provider") {
        if(scope==="provider")this.blockedProviders.set(model.provider,Date.now()+120000);
        if(!this.repository)return;
        try {await this.repository.failure(scope==="provider"?this.providerKey(model):this.modelKey(model),
            scope==="provider"?attempt.provider:attempt.model,scope==="provider"?1:3);}
        catch {/* keep local telemetry */}
    }
    async release(model:ModelNode,attempt:ScheduledAttempt) {
        if(!this.repository)return;
        await Promise.allSettled([this.repository.release(this.modelKey(model),attempt.model),
            this.repository.release(this.providerKey(model),attempt.provider)]);
    }
}
