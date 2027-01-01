export interface Verification {
    status:"checked"|"needs_review";
    invalidCitations:number[];
    citationsPresent:boolean;
    checked:"citation_indices"|"structured_output"|"completion";
}
/** Structural validation only; a valid citation index is not proof a claim is true. */
export class VerificationEngine {
    inspect(text:string,sourceCount:number,requiresJson=false):Verification {
        if(requiresJson)return {status:"checked",invalidCitations:[],citationsPresent:false,checked:"structured_output"};
        if(!sourceCount)return {status:"checked",invalidCitations:[],citationsPresent:false,checked:"completion"};
        const indices=[...text.matchAll(/\[(\d{1,3})\]/g)].map(match=>Number(match[1]));
        const invalid=[...new Set(indices.filter(index=>index<1||index>sourceCount))];
        return {status:indices.length>0&&invalid.length===0?"checked":"needs_review",
            invalidCitations:invalid,citationsPresent:indices.length>0,checked:"citation_indices"};
    }
}
