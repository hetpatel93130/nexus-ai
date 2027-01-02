"use client";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Mic, Square } from "lucide-react";
import { focusComposer } from "@/hooks/useComposerFocus";

type Recognition = {
    lang:string;
    interimResults:boolean;
    start:()=>void;
    stop:()=>void;
    abort:()=>void;
    onstart:()=>void;
    onresult:(event:{results:ArrayLike<{0:{transcript:string};isFinal:boolean}>})=>void;
    onerror:(event:{error:string})=>void;
    onend:()=>void;
};
type SpeechWindow = Window & {
    SpeechRecognition?:new()=>Recognition;
    webkitSpeechRecognition?:new()=>Recognition;
};
function speechAPI(){
    const browser=window as SpeechWindow;
    return browser.SpeechRecognition??browser.webkitSpeechRecognition;
}

const subscribe=()=>()=>{};
const supportsSpeech=()=>!!speechAPI()&&window.isSecureContext;

interface VoiceProps {
    disabled:boolean;
    onListening:(active:boolean)=>void;
    onTranscript:(text:string)=>void;
    onNotice:(text:string)=>void;
}

export default function VoiceButton({disabled,onListening,onTranscript,onNotice}:VoiceProps){
    const supported=useSyncExternalStore(subscribe,supportsSpeech,()=>false);
    const [active,setActive]=useState(false);
    const [meterReady,setMeterReady]=useState(false);
    const current=useRef<Recognition|null>(null);
    const meter=useRef<HTMLCanvasElement>(null);
    const latest=useRef(onTranscript);
    useLayoutEffect(()=>{latest.current=onTranscript;},[onTranscript]);
    useEffect(()=>{
        const abort=()=>{
            if(document.hidden)current.current?.abort();
        };
        document.addEventListener("visibilitychange",abort);
        return ()=>{
            document.removeEventListener("visibilitychange",abort);
            const session=current.current;
            current.current=null;
            session?.abort();
        };
    },[]);
    // Draw only while dictating. Audio samples never leave this meter or play back.
    useEffect(()=>{
        if(!active||!meterReady||!navigator.mediaDevices?.getUserMedia||!window.AudioContext||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
        let disposed=false, frame=0;
        let stream:MediaStream|undefined, audio:AudioContext|undefined;
        const stop=()=>{
            disposed=true;
            cancelAnimationFrame(frame);
            stream?.getTracks().forEach(track=>track.stop());
            if(audio)void audio.close().catch(()=>{});
        };
        void navigator.mediaDevices.getUserMedia({audio:true}).then(input=>{
            stream=input;
            if(disposed||!meter.current)return stop();
            const ctx=meter.current.getContext("2d");
            if(!ctx)return stop();
            audio=new AudioContext();
            const analyser=audio.createAnalyser();
            analyser.fftSize=256;
            audio.createMediaStreamSource(input).connect(analyser);
            const data=new Uint8Array(analyser.fftSize);
            function draw(){
                if(disposed||!ctx)return;
                analyser.getByteTimeDomainData(data);
                ctx.clearRect(0,0,100,48);
                ctx.fillStyle="#c5b7ff";
                for(let i=0;i<12;i++){
                    const h=Math.min(46,4+Math.abs(data[i*20]-128)*1.8);
                    ctx.fillRect(2+i*8,24-h/2,4,h);
                }
                frame=requestAnimationFrame(draw);
            }
            draw();
        }).catch(stop);
        return stop;
    },[active,meterReady]);
    function toggle(){
        if(current.current){current.current.stop();setMeterReady(false);return;}
        const API=speechAPI();
        if(!API||disabled)return;
        try {
            const session=new API();
            current.current=session;
            session.lang=navigator.language;
            session.interimResults=true;
            let result="",error="";
            session.onstart=()=>{if(current.current===session)setMeterReady(true);};
            session.onresult=e=>{
                if(current.current!==session)return;
                result=Array.from(e.results,item=>item[0].transcript).join(" ").trim();
                onNotice(result);
            };
            session.onerror=e=>{
                error=["not-allowed","service-not-allowed"].includes(e.error)
                    ?"Dictation blocked. Allow microphone access in browser settings."
                    :e.error==="no-speech"?"No speech detected. Try again.":"Dictation stopped. You can type instead.";
            };
            session.onend=()=>{
                if(current.current!==session)return;
                current.current=null;
                setMeterReady(false);
                setActive(false);
                onListening(false);
                if(result)latest.current(result);
                onNotice(error||(!result?"No speech detected. Try again.":""));
                focusComposer();
            };
            session.start();
            setActive(true);
            onListening(true);
            onNotice("");
        } catch {
            current.current=null;
            setActive(false);
            onListening(false);
            onNotice("Dictation is unavailable. Check your browser permissions.");
        }
    }
    if(!supported)return null;
    return <>
        {active&&<canvas ref={meter} className="nx-meter" width="100" height="48" aria-hidden="true"/>}
        <button type="button" className="nx-icon-button nx-mic" aria-label={active?"Stop dictation":"Dictate message"}
            title={active?"Stop dictation":"Dictate using your browser’s speech service"} aria-pressed={active}
            disabled={disabled&&!active} onClick={toggle}>{active?<Square size={15} fill="currentColor"/>:<Mic size={20} strokeWidth={1.75}/>}</button>
    </>;
}
