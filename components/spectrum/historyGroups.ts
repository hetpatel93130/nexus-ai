/** Calendar boundaries, rather than elapsed 24-hour periods, in the visitor's timezone. */
export function groupHistory<T extends {createdAt:number}>(sessions:readonly T[], now=new Date()) {
    const today=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
    const yesterday=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1).getTime();
    const week=new Date(now.getFullYear(),now.getMonth(),now.getDate()-6).getTime();
    const groups:[string,T[]][]=[["Today",[]],["Yesterday",[]],["Last 7 days",[]],["Earlier",[]]];
    for(const session of sessions) {
        const index=session.createdAt>=today?0:session.createdAt>=yesterday?1:session.createdAt>=week?2:3;
        groups[index][1].push(session);
    }
    return groups.filter(([,items])=>items.length>0);
}
