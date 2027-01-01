import type { PrismaClient } from "@prisma/client";
import { randomUUID } from "node:crypto";
export interface RouteState {
    key:string;requests:number;successes:number;consecutiveFailures:number;
    averageLatency:number;averageFirstToken:number|null;
    cooldownUntil:Date|null;probeId:string|null;probeUntil:Date|null;updatedAt:Date;
}
export interface RouteLease {allowed:boolean;probeId?:string}
export interface RuntimeRepository {
    snapshots(keys:string[]):Promise<RouteState[]>;
    acquire(key:string,now:Date):Promise<RouteLease>;
    success(key:string,lease:RouteLease,latency:number,first?:number):Promise<void>;
    failure(key:string,lease:RouteLease,threshold:number):Promise<void>;
    release(key:string,lease:RouteLease):Promise<void>;
}
export class PrismaRuntimeRepository implements RuntimeRepository {
    constructor(private readonly database:()=>Promise<PrismaClient>=async()=> (await import("../../../prisma")).prisma) {}
    async snapshots(keys:string[]) {
        const prisma=await this.database();
        return prisma.routeRuntime.findMany({where:{key:{in:keys}}});
    }
    async acquire(key:string,now:Date):Promise<RouteLease> {
        const prisma=await this.database();
        const state=await prisma.routeRuntime.findUnique({where:{key}});
        if(!state?.cooldownUntil)return {allowed:true};
        if(state.cooldownUntil>now)return {allowed:false};
        const probeId=randomUUID();
        const updated=await prisma.routeRuntime.updateMany({
            where:{key,cooldownUntil:{lte:now},OR:[{probeUntil:null},{probeUntil:{lte:now}}]},
            data:{probeId,probeUntil:new Date(now.getTime()+125000)},
        });
        return updated.count===1?{allowed:true,probeId}:{allowed:false};
    }
    async success(key:string,lease:RouteLease,latency:number,first?:number) {
        const prisma=await this.database();
        const probe=lease.probeId??"";
        const firstValue=first??null;
        const now=new Date();
        await prisma.$executeRaw`
            INSERT INTO "RouteRuntime" ("key","requests","successes","averageLatency","averageFirstToken","updatedAt")
            VALUES (${key},1,1,${latency},${firstValue}::double precision,${now})
            ON CONFLICT ("key") DO UPDATE SET
                "requests"="RouteRuntime"."requests"+1,
                "successes"="RouteRuntime"."successes"+1,
                "averageLatency"=CASE WHEN "RouteRuntime"."successes"=0 THEN ${latency} ELSE "RouteRuntime"."averageLatency"*0.8+${latency}*0.2 END,
                "averageFirstToken"=CASE WHEN ${firstValue}::double precision IS NULL THEN "RouteRuntime"."averageFirstToken" WHEN "RouteRuntime"."averageFirstToken" IS NULL THEN ${firstValue}::double precision ELSE "RouteRuntime"."averageFirstToken"*0.8+${firstValue}::double precision*0.2 END,
                "consecutiveFailures"=CASE WHEN "RouteRuntime"."cooldownUntil" IS NULL OR "RouteRuntime"."probeId"=${probe} THEN 0 ELSE "RouteRuntime"."consecutiveFailures" END,
                "cooldownUntil"=CASE WHEN "RouteRuntime"."probeId"=${probe} THEN NULL ELSE "RouteRuntime"."cooldownUntil" END,
                "probeId"=CASE WHEN "RouteRuntime"."probeId"=${probe} THEN NULL ELSE "RouteRuntime"."probeId" END,
                "probeUntil"=CASE WHEN "RouteRuntime"."probeId"=${probe} THEN NULL ELSE "RouteRuntime"."probeUntil" END,
                "updatedAt"=${now}`;
    }
    async failure(key:string,lease:RouteLease,threshold:number) {
        const prisma=await this.database();
        const now=new Date(),cooldown=new Date(now.getTime()+120000),probe=lease.probeId??"";
        await prisma.$executeRaw`
            INSERT INTO "RouteRuntime" ("key","requests","consecutiveFailures","cooldownUntil","updatedAt")
            VALUES (${key},1,1,${threshold===1?cooldown:null}::timestamp,${now})
            ON CONFLICT ("key") DO UPDATE SET
                "requests"="RouteRuntime"."requests"+1,
                "consecutiveFailures"="RouteRuntime"."consecutiveFailures"+1,
                "cooldownUntil"=CASE WHEN "RouteRuntime"."consecutiveFailures"+1>=${threshold} OR "RouteRuntime"."probeId"=${probe} THEN ${cooldown} ELSE "RouteRuntime"."cooldownUntil" END,
                "probeId"=CASE WHEN "RouteRuntime"."probeId"=${probe} THEN NULL ELSE "RouteRuntime"."probeId" END,
                "probeUntil"=CASE WHEN "RouteRuntime"."probeId"=${probe} THEN NULL ELSE "RouteRuntime"."probeUntil" END,
                "updatedAt"=${now}`;
    }
    async release(key:string,lease:RouteLease) {
        if(!lease.probeId)return;
        const prisma=await this.database();
        await prisma.routeRuntime.updateMany({where:{key,probeId:lease.probeId},data:{probeId:null,probeUntil:null}});
    }
}
