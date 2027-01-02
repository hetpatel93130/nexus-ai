import test from "node:test";
import assert from "node:assert/strict";
import { particleBudget, makeSeeds, sampleParticle, lowerParticleQuality, MAX_PARTICLES } from "../components/spectrum/particleModel.ts";
import { PARTICLE_VERTEX, PARTICLE_FRAGMENT } from "../components/spectrum/particleRenderer.ts";

test("live particle buffers respect Retina density and hard GPU/CPU bounds",()=>{
    const phone=particleBudget(390,550,3,"workspace");
    assert.equal(phone.dpr,3);
    assert.equal(phone.pixelWidth,1170);
    assert.equal(phone.pixelHeight,1650);
    assert.ok(phone.count>500&&phone.count<=MAX_PARTICLES);
    for(const mode of ["workspace","landing","pro","halo"]){
        const wide=particleBudget(7680,4320,4,mode);
        assert.ok(wide.pixelWidth*wide.pixelHeight<=4_500_000);
        assert.ok(Math.max(wide.pixelWidth,wide.pixelHeight)<=4096);
        assert.ok(wide.count<=MAX_PARTICLES);
        const cpu=particleBudget(1920,1200,3,mode,true);
        assert.ok(cpu.count<=1000);
        assert.ok(cpu.pixelWidth*cpu.pixelHeight<=1_500_000);
    }
});
test("particles have independent deterministic seeds and move relative to one another",()=>{
    const seeds=makeSeeds(100,"workspace");
    assert.deepEqual(seeds,makeSeeds(100,"workspace"));
    assert.notDeepEqual(seeds,makeSeeds(100,"halo"));
    const velocities=[];
    for(let i=0;i<100;i++){
        const seed=Array.from(seeds.slice(i*4,i*4+4));
        for(const mode of ["workspace","halo"]){
            const a=sampleParticle(...seed,0,mode),b=sampleParticle(...seed,1,mode);
            assert.notEqual(a.x,b.x);
            assert.ok(Number.isFinite(b.y)&&b.hue>=0&&b.hue<1);
            assert.ok(b.alpha>=0&&b.alpha<=1&&b.diameter>0&&b.diameter<3.6);
            if(mode==="workspace")velocities.push(Math.round((b.x-a.x)*100000));
        }
    }
    assert.ok(new Set(velocities).size>75,"particles must not translate as one image");
});
test("quality drops only after sustained slow frames, with a safe minimum",()=>{
    assert.deepEqual(lowerParticleQuality(1,60,1,45),{countScale:1,fps:60});
    assert.deepEqual(lowerParticleQuality(1,60,12,20),{countScale:1,fps:60});
    const a=lowerParticleQuality(1,60,20,45);
    assert.equal(a.fps,60);assert.ok(a.countScale<1&&a.countScale>.55);
    const b=lowerParticleQuality(a.countScale,60,30,45);
    assert.equal(b.countScale,.55);
    assert.deepEqual(lowerParticleQuality(b.countScale,60,30,45),{countScale:.55,fps:30});
});
test("renderer procedurally draws points instead of sampling a moving texture",()=>{
    assert.match(PARTICLE_VERTEX,/a_seed/);
    assert.match(PARTICLE_VERTEX,/gl_PointSize/);
    assert.match(PARTICLE_VERTEX,/u_pointer/);
    assert.match(PARTICLE_FRAGMENT,/gl_PointCoord/);
    assert.doesNotMatch(PARTICLE_FRAGMENT,/sampler2D|texture2D/);
});
