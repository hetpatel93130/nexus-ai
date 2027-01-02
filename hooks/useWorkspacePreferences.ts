"use client";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

export const defaults = { motion: true, suggestions: true, enterToSend: true, nearby: false };
export type Preferences = typeof defaults;
const key = "nexus.workspace.v1";
export function readPreferences(raw: string | null): Preferences {
    const result = { ...defaults };
    try {
        const stored = JSON.parse(raw || "{}");
        for (const name of Object.keys(defaults) as (keyof Preferences)[]) {
            if (typeof stored?.[name] === "boolean") result[name] = stored[name];
        }
    } catch { /* Invalid or old settings use the defaults. */ }
    return result;
}
function subscribe(notify:()=>void) {
    window.addEventListener("storage",notify);
    window.addEventListener("nexus-settings",notify);
    return ()=>{
        window.removeEventListener("storage",notify);
        window.removeEventListener("nexus-settings",notify);
    };
}
function snapshot(){
    try { return localStorage.getItem(key); } catch { return null; }
}
export function useWorkspacePreferences() {
    const raw=useSyncExternalStore(subscribe,snapshot,()=>null);
    const [session,setSession]=useState<Preferences|null>(null);
    const preferences=useMemo(()=>session??readPreferences(raw),[session,raw]);
    const toggle=useCallback((name:keyof Preferences)=>{
        const next={...preferences,[name]:!preferences[name]};
        try {
            localStorage.setItem(key,JSON.stringify(next));
            setSession(null);
            window.dispatchEvent(new Event("nexus-settings"));
        } catch {setSession(next);}
    },[preferences]);
    return useMemo(()=>({preferences,toggle,temporary:!!session}),[preferences,toggle,session]);
}
export type WorkspaceSettings=ReturnType<typeof useWorkspacePreferences>;
