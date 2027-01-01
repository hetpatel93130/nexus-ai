/** Shared, deterministic particles and bounded rendering budgets. No browser dependencies. */
export type ParticleMode = "workspace" | "landing" | "pro" | "halo";
export type ParticleBudget = { width:number; height:number; pixelWidth:number; pixelHeight:number; dpr:number; count:number };
export const MAX_PARTICLES = 4000;
const clamp = (v:number, lo:number, hi:number) => Math.max(lo, Math.min(hi, v));
const fract = (n:number) => n-Math.floor(n);
const tau = Math.PI*2;
const smooth = (a:number,b:number,v:number) => {
    const t=clamp((v-a)/(b-a),0,1);
    return t*t*(3-2*t);
};

export function particleBudget(width:number,height:number,nativeDpr:number,mode:ParticleMode,fallback=false):ParticleBudget {
    const w=Math.max(1,Math.floor(width)),h=Math.max(1,Math.floor(height));
    const maxPixels=fallback?1_500_000:mode==="halo"?1_100_000:w<650?2_650_000:4_500_000;
    // Respect Retina displays without allowing an unbounded GPU framebuffer on 4K/8K screens.
    const dpr=Math.min(clamp(nativeDpr||1,1,fallback?2:3),Math.sqrt(maxPixels/(w*h)),4096/Math.max(w,h));
    const nominal=mode==="halo"?Math.round(w*h/130):Math.round(w*h/180);
    const cap=mode==="halo"?1150:mode==="pro"?1000:MAX_PARTICLES;
    const count=clamp(nominal,mode==="halo"?360:450,cap);
    return {width:w,height:h,pixelWidth:Math.max(1,Math.floor(w*dpr)),pixelHeight:Math.max(1,Math.floor(h*dpr)),dpr,
        count:fallback?Math.min(mode==="halo"?520:1000,Math.round(count*.58)):count};
}

export function makeSeeds(count:number,mode:ParticleMode) {
    let seed=mode==="halo"?842159:27012027;
    const data=new Float32Array(count*4);
    for(let i=0;i<data.length;i++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        data[i]=(seed+.5)/4294967296;
    }
    return data;
}

/** Canvas fallback follows the same spatial model as the GPU shader. */
export function sampleParticle(a:number,b:number,c:number,d:number,time:number,mode:ParticleMode) {
    const phase=c*tau,depth=b;
    let x:number,y:number,hue:number,alpha:number;
    const pulse=.66+.34*Math.sin(phase+time*(.6+d*.8));
    let diameter=1.5+depth*1.4+Math.pow(pulse,4)*.60;
    if(mode==="halo"){
        const theta=a*tau+time*(.17+depth*.115)+.05*Math.sin(time*.48+phase);
        const radius=.335+(b-.5)*.15+.018*Math.sin(theta*3+time*.3+phase);
        x=.5+Math.cos(theta)*radius;
        y=.5+Math.sin(theta)*radius*.84+.023*Math.sin(theta*2+phase);
        hue=fract(theta/tau+time*.028+d*.07);
        alpha=(.48+depth*.45)*(.78+.22*pulse);
        diameter*=.87;
    }else{
        const progress=fract(a+time*(.012+.013*depth));
        x=progress*1.10-.05;
        const wave=.49+.17*Math.sin(x*6.7-time*.30)+.058*Math.sin(x*13.7+time*.19);
        const ribbon=(b-.5)*(.26+.13*Math.sin(x*3.1+phase));
        const orbit=.027*Math.sin(phase+time*(.43+d*.37))+.012*Math.sin(x*18+phase-time*.31);
        const dust=d>.91;
        y=dust?.09+.82*c+.025*Math.sin(time*.42+phase):wave+ribbon+orbit;
        hue=fract(x*.91+depth*.15+time*.036+d*.08);
        const edge=smooth(-.025,.10,x)*(1-smooth(.90,1.025,x));
        alpha=edge*(dust?.19+.23*pulse:(.40+.48*depth)*(.72+.28*pulse));
        if(dust)diameter*=.68;
    }
    return {x,y,hue,alpha,diameter};
}

/** Dynamic quality degrades only after repeated slow draw intervals, never on one frame. */
export function lowerParticleQuality(countScale:number, fps:30|60, slowFrames:number, frameCount:number) {
    if(frameCount<30||slowFrames/frameCount<.24)return {countScale,fps};
    if(countScale>.58)return {countScale:Math.max(.55,countScale*.73),fps};
    return {countScale,fps:30 as const};
}
