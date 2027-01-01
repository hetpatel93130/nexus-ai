"use client";
import { useCallback,useEffect,useRef,useState } from "react";
import { useSession } from "next-auth/react";
import type { Allowance } from "@/lib/server/usage/EntitlementPolicy";

export function refreshAllowance() {
    window.dispatchEvent(new Event("nexus-allowance-refresh"));
}
export function useAllowance() {
    const {status,data}=useSession();
    const [allowance,setAllowance]=useState<Allowance|null>(null);
    const [error,setError]=useState(false);
    const sequence=useRef(0);
    const refresh=useCallback(async()=>{
        if(status==="loading")return;
        const current=++sequence.current;
        try {
            const response=await fetch("/api/usage",{credentials:"same-origin",cache:"no-store"});
            if(!response.ok)throw new Error("Unavailable");
            const next=await response.json() as Allowance;
            if(current===sequence.current){setAllowance(next);setError(false);}
        } catch {if(current===sequence.current){setAllowance(null);setError(true);}}
    },[status,data?.user?.email]);
    useEffect(()=>{
        setAllowance(null);
        void refresh();
        const listener=()=>{void refresh();};
        window.addEventListener("focus",listener);
        window.addEventListener("nexus-allowance-refresh",listener);
        const timer=window.setInterval(listener,30000);
        return ()=>{sequence.current++;window.removeEventListener("focus",listener);window.removeEventListener("nexus-allowance-refresh",listener);window.clearInterval(timer);};
    },[refresh]);
    return {allowance,error,refresh};
}
