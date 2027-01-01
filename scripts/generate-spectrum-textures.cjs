// Original, deterministic UI particle textures. Run only at design/build-authoring time.
// No user data, no network, no browser canvas or animation loop. Next already brings sharp.
const sharp = require("sharp");
const path = require("node:path");
const fs = require("node:fs");
const out = path.resolve(__dirname,"../public/spectrum");
fs.mkdirSync(out,{recursive:true});
let seed=27122026;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
const clamp=(x,min=0,max=1)=>Math.min(max,Math.max(min,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const palette=[[255,91,146],[255,130,77],[255,224,114],[111,238,170],[91,212,251],[120,126,255],[206,125,255],[255,91,146]];
function chroma(t,white=0){
    t=((t%1)+1)%1*(palette.length-1);const i=Math.floor(t),f=t-i;
    return palette[i].map((v,j)=>Math.round((v+(palette[i+1][j]-v)*f)*(1-white)+255*white));
}
function texture(w,h){
    const data=Buffer.alloc(w*h*4);
    function dot(x,y,r,rgb,a){
        for(let iy=Math.max(0,Math.floor(y-r-1));iy<=Math.min(h-1,Math.ceil(y+r+1));iy++){
            for(let ix=Math.max(0,Math.floor(x-r-1));ix<=Math.min(w-1,Math.ceil(x+r+1));ix++){
                const cover=clamp(r+.55-Math.hypot(ix+.5-x,iy+.5-y));if(!cover)continue;
                const i=(iy*w+ix)*4,old=data[i+3]/255,alpha=clamp(a*cover),next=alpha+old*(1-alpha);
                for(let c=0;c<3;c++)data[i+c]=Math.round((rgb[c]*alpha+data[i+c]*old*(1-alpha))/next);
                data[i+3]=Math.round(next*255);
            }
        }
    }
    async function save(name){
        await sharp(data,{raw:{width:w,height:h,channels:4}}).webp({quality:80,alphaQuality:75,effort:6}).toFile(path.join(out,name));
    }
    return {dot,save};
}
async function main(){
    const W=1600,H=700,tide=texture(W,H);
    // Several thousand micro-lights arranged along a folded, gently undulating ribbon.
    // The pigment travels from pink through amber, green, cyan, indigo and violet.
    for(let row=0;row<43;row++){
        const v=row/42;
        for(let col=0;col<180;col++){
            const u=col/179;
            const envelope=smooth(0,.13,u)*(1-smooth(.86,1,u))*smooth(0,.15,v)*(1-smooth(.79,1,v));
            const fold= Math.sin(u*Math.PI*2.15+v*2.9);
            const x=42+u*(W-84)+Math.sin(v*5+u*12)*26+(row%2)*2.4;
            const y=H*(.25+v*.55)+Math.sin(u*6.9+.6)*84+fold*(24+v*30)+Math.sin(u*14.4-v*3)*12;
            const depth=.48+.52*Math.pow(Math.sin(v*Math.PI),.8);
            const light=.56+.44*(.5+.5*Math.sin(u*13+v*8));
            const radius=(.80+1.12*depth)*( .82+random()*.4);
            const alpha=envelope*depth*light*(.65+random()*.31);
            tide.dot(x+(random()-.5)*1.1,y+(random()-.5)*1.4,radius,chroma(u*1.06+v*.25,.15+random()*.16),alpha);
        }
    }
    // Small, irregular specks break up the orderly lines without competing with the interface.
    for(let i=0;i<310;i++){
        const u=random(),v=random(),env=smooth(0,.13,u)*(1-smooth(.86,1,u))*smooth(0,.13,v)*(1-smooth(.84,1,v));
        tide.dot(40+u*(W-80),100+v*(H-135),.6+random()*.85,chroma(u+v*.16,.25),env*(.25+random()*.35));
    }
    await tide.save("chroma-tide.webp");
    // Prism: a multi-stranded toroidal orbit, visually distinct from the Nexus logo.
    const S=768,orb=texture(S,S);
    for(let row=0;row<27;row++){
        const v=row/26;
        const steps=218+Math.round(v*75);
        for(let i=0;i<steps;i++){
            const theta=i/steps*Math.PI*2;
            const twist=theta+v*.16;
            const rad=226+(v-.5)*128+18*Math.sin(theta*3+v*5);
            const x=S/2+Math.cos(twist)*rad+14*Math.sin(theta*3+v*4);
            const y=S/2+Math.sin(twist)*rad*.88+23*Math.cos(theta*2+v*5);
            const edge=smooth(0,.15,v)*(1-smooth(.81,1,v));
            const pulse=.47+.53*Math.pow(.5+.5*Math.sin(theta*2.3-v*5),1.7);
            const r=(.9+1.12*edge)*(.74+random()*.36);
            const alpha=edge*pulse*(.65+random()*.31);
            orb.dot(x,y,r,chroma(theta/(2*Math.PI)+v*.22,.17+random()*.13),alpha);
        }
    }
    for(let i=0;i<210;i++){
        const t=random()*Math.PI*2,rad=150+random()*181;
        orb.dot(S/2+Math.cos(t)*rad,S/2+Math.sin(t)*rad*.93,.65+random()*.7,chroma(t/(Math.PI*2),.3),.13+random()*.33);
    }
    await orb.save("prism-halo.webp");
}
main().catch(e=>{console.error(e);process.exit(1);});
