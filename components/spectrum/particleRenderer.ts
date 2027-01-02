import { makeSeeds, particleBudget, sampleParticle, MAX_PARTICLES, type ParticleBudget, type ParticleMode } from "./particleModel";

export type PointerPosition = {x:number;y:number;strength:number};
const NO_POINTER:PointerPosition={x:-10,y:-10,strength:0};
export type ParticleRenderer = {
    engine:"webgl"|"canvas2d";
    resize(width:number,height:number,dpr:number):void;
    draw(time:number,quality:number,pointer?:PointerPosition):void;
    dispose():void;
};

/** The positions are evaluated on the GPU, not painted into moving bitmap textures.
 * Every seed has a distinct speed, phase, size, depth and colour. */
export const PARTICLE_VERTEX = `
precision highp float;
attribute vec4 a_seed;
uniform float u_time;
uniform float u_dpr;
uniform float u_halo;
uniform vec2 u_dimensions;
uniform vec3 u_pointer;
uniform float u_maxPoint;
varying mediump vec3 v_color;
varying mediump float v_alpha;
varying mediump float v_size;
const float TAU=6.28318530718;
void main(){
    float t=u_time;
    float phase=a_seed.z*TAU;
    float depth=a_seed.y;
    float pulse=.66+.34*sin(phase+t*(.6+a_seed.w*.8));
    float diameter=1.5+depth*1.4+pow(pulse,4.0)*.60;
    float x,y,hue,alpha;
    if(u_halo>.5){
        float theta=a_seed.x*TAU+t*(.17+depth*.115)+.05*sin(t*.48+phase);
        float radius=.335+(depth-.5)*.15+.018*sin(theta*3.0+t*.3+phase);
        x=.5+cos(theta)*radius;
        y=.5+sin(theta)*radius*.84+.023*sin(theta*2.0+phase);
        hue=fract(theta/TAU+t*.028+a_seed.w*.07);
        alpha=(.48+depth*.45)*(.78+.22*pulse);
        diameter*=.87;
    }else{
        float progress=fract(a_seed.x+t*(.012+.013*depth));
        x=progress*1.10-.05;
        float wave=.49+.17*sin(x*6.7-t*.30)+.058*sin(x*13.7+t*.19);
        float ribbon=(depth-.5)*(.26+.13*sin(x*3.1+phase));
        float orbit=.027*sin(phase+t*(.43+a_seed.w*.37))+.012*sin(x*18.0+phase-t*.31);
        bool dust=a_seed.w>.91;
        y=dust?.09+.82*a_seed.z+.025*sin(t*.42+phase):wave+ribbon+orbit;
        hue=fract(x*.91+depth*.15+t*.036+a_seed.w*.08);
        float edge=smoothstep(-.025,.10,x)*(1.0-smoothstep(.90,1.025,x));
        alpha=edge*(dust?.19+.23*pulse:(.40+.48*depth)*(.72+.28*pulse));
        if(dust)diameter*=.68;
        // A local, subtle ripple follows fine-pointer movement; no pointer events on the canvas.
        vec2 delta=(vec2(x,y)-u_pointer.xy)*u_dimensions;
        float distanceToPointer=length(delta);
        float influence=(1.0-smoothstep(12.0,155.0,distanceToPointer))*u_pointer.z;
        float shift=influence*(5.0+6.0*sin(distanceToPointer*.047-t*2.8));
        vec2 ripple=delta/max(distanceToPointer,1.0)*shift/u_dimensions;
        x+=ripple.x;
        y+=ripple.y;
        alpha=min(.97,alpha+influence*.18);
    }
    vec3 rgb=.56+.44*cos(TAU*(hue+vec3(0.0,.67,.33)));
    // Bright, clean micro-light cores, not soft blurred globes.
    v_color=mix(rgb,vec3(1.0),.29+.23*pow(pulse,3.0));
    v_alpha=clamp(alpha,0.0,1.0);
    v_size=clamp(diameter*u_dpr,1.0,u_maxPoint);
    gl_PointSize=v_size;
    gl_Position=vec4(x*2.0-1.0,1.0-y*2.0,0.0,1.0);
}
`;

export const PARTICLE_FRAGMENT = `
precision mediump float;
varying mediump vec3 v_color;
varying mediump float v_alpha;
varying mediump float v_size;
void main(){
    float r=length(gl_PointCoord*2.0-1.0);
    float edge=min(.68,1.35/max(v_size,1.0));
    float coverage=1.0-smoothstep(1.0-edge,1.0,r);
    float a=v_alpha*coverage;
    gl_FragColor=vec4(v_color*a,a);
}
`;

function compile(gl:WebGLRenderingContext,kind:number,source:string) {
    const shader=gl.createShader(kind);
    if(!shader)return null;
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}
    return shader;
}

export function createGpuRenderer(canvas:HTMLCanvasElement,mode:ParticleMode):ParticleRenderer|null {
    // Do not opt into a high-power/discrete GPU solely for decoration.
    const gl=canvas.getContext("webgl",{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,
        preserveDrawingBuffer:false,powerPreference:"low-power",failIfMajorPerformanceCaveat:true});
    if(!gl)return null;
    const vs=compile(gl,gl.VERTEX_SHADER,PARTICLE_VERTEX),fs=compile(gl,gl.FRAGMENT_SHADER,PARTICLE_FRAGMENT);
    if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return null;}
    const program=gl.createProgram();
    if(!program){gl.deleteShader(vs);gl.deleteShader(fs);return null;}
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    gl.deleteShader(vs);gl.deleteShader(fs);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return null;}
    const data=makeSeeds(MAX_PARTICLES,mode),buffer=gl.createBuffer();
    if(!buffer){gl.deleteProgram(program);return null;}
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
    gl.useProgram(program);
    const attr=gl.getAttribLocation(program,"a_seed");
    if(attr<0){gl.deleteBuffer(buffer);gl.deleteProgram(program);return null;}
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr,4,gl.FLOAT,false,0,0);
    const uniforms=Object.fromEntries(["u_time","u_dpr","u_halo","u_dimensions","u_pointer","u_maxPoint"].map(name=>[name,gl.getUniformLocation(program,name)]));
    const pointRange=gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE) as Float32Array;
    gl.uniform1f(uniforms.u_maxPoint,pointRange[1]);
    gl.uniform1f(uniforms.u_halo,mode==="halo"?1:0);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0,0,0,0);
    let budget:ParticleBudget=particleBudget(1,1,1,mode);
    return {
        engine:"webgl",
        resize(w,h,dpr){
            budget=particleBudget(w,h,dpr,mode);
            canvas.width=budget.pixelWidth;canvas.height=budget.pixelHeight;
            gl.viewport(0,0,budget.pixelWidth,budget.pixelHeight);
            gl.uniform1f(uniforms.u_dpr,budget.dpr);
            gl.uniform2f(uniforms.u_dimensions,budget.width,budget.height);
        },
        draw(time,quality,pointer=NO_POINTER){
            if(gl.isContextLost())return;
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform1f(uniforms.u_time,time);
            gl.uniform3f(uniforms.u_pointer,pointer.x,pointer.y,pointer.strength);
            gl.drawArrays(gl.POINTS,0,Math.max(1,Math.round(budget.count*quality)));
        },
        dispose(){
            gl.deleteBuffer(buffer);gl.deleteProgram(program);
            // Release the context on navigation rather than accumulating decorative GPU allocations.
            gl.getExtension("WEBGL_lose_context")?.loseContext();
        }
    };
}

export function createCanvasRenderer(canvas:HTMLCanvasElement,mode:ParticleMode):ParticleRenderer|null {
    const ctx=canvas.getContext("2d",{alpha:true});
    if(!ctx)return null;
    const seeds=makeSeeds(1100,mode);
    const bins=24, positions=new Float32Array(1100*4);
    const colors=Array.from({length:bins},(_,i)=>{
        const h=i/bins;
        const rgb=[0,.67,.33].map(offset=>Math.round((.56+.44*Math.cos(2*Math.PI*(h+offset)))*.70*255+.30*255));
        return `rgb(${rgb.join(",")})`;
    });
    let budget=particleBudget(1,1,1,mode,true);
    return {
        engine:"canvas2d",
        resize(w,h,dpr){
            budget=particleBudget(w,h,dpr,mode,true);
            canvas.width=budget.pixelWidth;canvas.height=budget.pixelHeight;
            ctx.setTransform(budget.dpr,0,0,budget.dpr,0,0);
        },
        draw(time,quality,pointer=NO_POINTER){
            ctx.clearRect(0,0,budget.width,budget.height);
            const count=Math.max(1,Math.round(budget.count*quality));
            // Calculate positions once, then batch points into colour/brightness groups.
            for(let i=0;i<count;i++){
                const j=i*4,p=sampleParticle(seeds[j],seeds[j+1],seeds[j+2],seeds[j+3],time,mode);
                let x=p.x*budget.width,y=p.y*budget.height;
                if(pointer.strength>0&&mode!=="halo"){
                    const dx=x-pointer.x*budget.width,dy=y-pointer.y*budget.height,d=Math.hypot(dx,dy);
                    if(d<155&&d>1){
                        const shift=(1-d/155)*pointer.strength*(5+6*Math.sin(d*.047-time*2.8));
                        x+=dx/d*shift;y+=dy/d*shift;
                    }
                }
                positions[j]=x;positions[j+1]=y;positions[j+2]=p.diameter*.5;
                positions[j+3]=p.alpha<.12?-1:Math.floor(p.hue*bins)*3+Math.min(2,Math.floor(p.alpha*3.3));
            }
            for(let bin=0;bin<bins;bin++){
                ctx.fillStyle=colors[bin];
                for(let level=0;level<3;level++){
                    ctx.globalAlpha=[.25,.48,.73][level];
                    const group=bin*3+level;
                    ctx.beginPath();
                    for(let i=0;i<count;i++){
                        const j=i*4;
                        if(positions[j+3]!==group)continue;
                        const x=positions[j],y=positions[j+1],radius=positions[j+2];
                        ctx.moveTo(x+radius,y);ctx.arc(x,y,radius,0,Math.PI*2);
                    }
                    ctx.fill();
                }
            }
            ctx.globalAlpha=1;
        },
        dispose(){ctx.clearRect(0,0,budget.width,budget.height);canvas.width=1;canvas.height=1;}
    };
}
