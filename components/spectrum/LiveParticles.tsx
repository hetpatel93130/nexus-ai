"use client";

import { memo, useEffect, useRef } from "react";
import { lowerParticleQuality, type ParticleMode } from "./particleModel";
import { createCanvasRenderer, createGpuRenderer, type ParticleRenderer } from "./particleRenderer";

/** One isolated drawing surface per visual. No React renders on animation frames. */
export default memo(function LiveParticles({mode,className}:{mode:ParticleMode;className:string}) {
    const ref=useRef<HTMLDivElement>(null);
    useEffect(()=>{
        const host=ref.current;
        if(!host)return;
        const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
        let canvas:HTMLCanvasElement|null=null,renderer:ParticleRenderer|null=null;
        let frame=0,visible=true,disposed=false, width=0,height=0,dpr=0;
        let time=0,lastDraw=0,quality=1,fps:30|60=60,slowFrames=0,frameCount=0;
        let pointerX=-10,pointerY=-10,pointerStrength=0, pointerTarget=0;
        const surface=host.closest<HTMLElement>(".nx-workspace,.nx-chroma-hero");
        function cancel(){
            if(frame)cancelAnimationFrame(frame);
            frame=0;lastDraw=0;slowFrames=0;frameCount=0;
            host!.dataset.motion="paused";
        }
        function onContextLost(event:Event){
            event.preventDefault();
            cancel();
            if(!disposed)install(true);
            schedule();
        }
        function detach(){
            if(canvas)canvas.removeEventListener("webglcontextlost",onContextLost);
            renderer?.dispose();
            renderer=null;canvas=null;
        }
        function install(fallback=false){
            detach();
            const next=document.createElement("canvas");
            next.setAttribute("aria-hidden","true");
            next.className="nx-particle-canvas";
            let result:ParticleRenderer|null=null;
            try{result=fallback?createCanvasRenderer(next,mode):createGpuRenderer(next,mode);}catch{/* Graceful fallback. */}
            if(!result&&!fallback){install(true);return;}
            host!.replaceChildren(next);
            canvas=next;renderer=result;
            host!.dataset.engine=result?.engine??"none";
            fps=result?.engine==="canvas2d"?30:60;
            quality=1;lastDraw=0;
            if(result?.engine==="webgl")next.addEventListener("webglcontextlost",onContextLost);
            if(result&&width>0&&height>0)result.resize(width,height,dpr||window.devicePixelRatio);
        }
        function canDraw(){return !disposed&&visible&&!document.hidden&&width>0&&height>0&&renderer!==null;}
        function schedule(){
            if(!canDraw()){cancel();return;}
            if(!frame)frame=requestAnimationFrame(tick);
        }
        function tick(now:number){
            frame=0;
            if(!canDraw()){cancel();return;}
            const still=reduced.matches;
            if(still){
                renderer!.draw(time,quality);
                host!.dataset.motion="still";
                lastDraw=0;
                return;
            }
            const delta=lastDraw?now-lastDraw:0;
            if(!lastDraw||delta>=1000/fps-1.1){
                if(delta>0){
                    time+=Math.min(delta,42)/1000;
                    pointerStrength+=(pointerTarget-pointerStrength)*Math.min(1,delta*.008);
                    frameCount++;
                    if(delta>(fps===60?25:45))slowFrames++;
                    if(frameCount>=45){
                        const next=lowerParticleQuality(quality,fps,slowFrames,frameCount);
                        quality=next.countScale;fps=next.fps;
                        frameCount=0;slowFrames=0;
                    }
                }
                lastDraw=now;
                renderer!.draw(time,quality,{x:pointerX,y:pointerY,strength:pointerStrength});
                if(host!.dataset.motion!=="running")host!.dataset.motion="running";
            }
            schedule();
        }
        function resize(){
            const w=host!.clientWidth,h=host!.clientHeight,nextDpr=window.devicePixelRatio;
            // Reallocate only when CSS dimensions or display pixel density change.
            if(w!==width||h!==height||nextDpr!==dpr){
                width=w;height=h;dpr=nextDpr;
                if(width>0&&height>0)renderer?.resize(width,height,dpr);
            }
            schedule();
        }
        function visibility(){if(document.hidden)cancel();else schedule();}
        function preference(){cancel();pointerTarget=0;schedule();}
        function pointerMove(e:PointerEvent){
            if(reduced.matches||e.pointerType!=="mouse"||!visible||document.hidden)return;
            // One layout read only when a mouse moves; no writes or React state in this listener.
            const rect=host!.getBoundingClientRect();
            if(rect.width<=0||rect.height<=0)return;
            pointerX=(e.clientX-rect.left)/rect.width;pointerY=(e.clientY-rect.top)/rect.height;
            pointerTarget=pointerX>=0&&pointerX<=1&&pointerY>=0&&pointerY<=1?1:0;
        }
        function pointerLeave(){pointerTarget=0;}
        install();
        resize();
        const observer=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(([entry])=>{
            visible=entry.isIntersecting;
            if(!visible)cancel();else schedule();
        }):null;
        observer?.observe(host);
        const sizeObserver=typeof ResizeObserver!=="undefined"?new ResizeObserver(resize):null;
        sizeObserver?.observe(host);
        window.addEventListener("resize",resize,{passive:true});
        reduced.addEventListener("change",preference);
        document.addEventListener("visibilitychange",visibility);
        if(mode!=="halo"&&mode!=="pro"){
            surface?.addEventListener("pointermove",pointerMove,{passive:true});
            surface?.addEventListener("pointerleave",pointerLeave,{passive:true});
        }
        return ()=>{
            disposed=true;cancel();observer?.disconnect();sizeObserver?.disconnect();
            window.removeEventListener("resize",resize);
            reduced.removeEventListener("change",preference);
            document.removeEventListener("visibilitychange",visibility);
            surface?.removeEventListener("pointermove",pointerMove);
            surface?.removeEventListener("pointerleave",pointerLeave);
            detach();host.replaceChildren();
        };
    },[mode]);
    return <div ref={ref} className={className} aria-hidden="true" data-motion="paused"/>;
});
