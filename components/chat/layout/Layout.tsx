"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, PanelLeftOpen, PanelLeftClose, SquarePen, Paperclip } from "lucide-react";
import Link from "next/link";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";
import { useChatScroll } from "@/hooks/useChatScroll";
import { useGlobalFileDrop } from "@/hooks/useGlobalFileDrop";
import { useClipboardFiles } from "@/hooks/useClipboardFiles";
import { focusComposer } from "@/hooks/useComposerFocus";
import { useWorkspacePreferences } from "@/hooks/useWorkspacePreferences";
import { addAttachments } from "../composer/attachments";
import type { ChatAttachment, Message } from "@/types/chat";
import Composer from "../composer/Composer";
import dynamic from "next/dynamic";
const MessageList=dynamic(()=>import("../messages/MessageList"),{loading:()=> <p className="nx-thread-loading" role="status">Opening conversation…</p>});
import { UsageStripContent } from "../UsageStrip";
import { useAllowance } from "@/hooks/useAllowance";
import { Atmosphere, BrandMark } from "@/components/spectrum/Brand";
import WorkspaceSidebar from "@/components/spectrum/WorkspaceSidebar";
import WorkspaceHome from "@/components/spectrum/WorkspaceHome";

interface LayoutProps {
    messages:Message[];
    input:string;
    files:ChatAttachment[];
    isLoading:boolean;
    onInputChange:(value:string)=>void;
    onFilesChange:(files:ChatAttachment[])=>void;
    onSend:(image:boolean,nearby:boolean)=>void;
    onStop:()=>void;
}

export default function Layout({messages,input,files,isLoading,onInputChange,onFilesChange,onSend,onStop}:LayoutProps) {
    const {currentSession,currentSessionId,historyError,createSession}=useChatSessionContext();
    const hasMessages=messages.length>0;
    const usage=useAllowance();
    const settings=useWorkspacePreferences();
    const {preferences}=settings;
    const [notice,setNotice]=useState("");
    const [imageMode,setImageMode]=useState(false);
    const previousId=useRef(currentSessionId);
    const shell=useRef<HTMLElement>(null);
    const [desktopOpen,setDesktopOpen]=useState(true);
    const [mobileOpen,setMobileOpen]=useState(false);
    const [isDesktop,setIsDesktop]=useState(false);
    const [searchOpen,setSearchOpen]=useState(false);
    const toggleRef=useRef<HTMLButtonElement>(null);
    const {scrollRef,contentRef,isAtBottom,scrollToBottom}=useChatScroll({messageCount:messages.length,conversationId:currentSession?.id??null,enabled:hasMessages});
    const latest=useRef({files,input,onFilesChange,onInputChange});
    useLayoutEffect(()=>{latest.current={files,input,onFilesChange,onInputChange};},[files,input,onFilesChange,onInputChange]);
    const addFiles=useCallback((incoming:File[])=>{
        if(document.querySelector("dialog[open]"))return;
        if(imageMode){setNotice("Exit image mode to attach a file.");return;}
        const {files,onFilesChange}=latest.current;
        const {next,notice}=addAttachments(files,incoming);
        setNotice(notice);
        if(next.length!==files.length)onFilesChange(next);
    },[imageMode]);
    const addText=useCallback((text:string)=>{if(document.querySelector("dialog[open]"))return;const {input,onInputChange}=latest.current;onInputChange(input.trim()?`${input}\n${text}`:text);},[]);
    const {isDragging}=useGlobalFileDrop({disabled:isLoading||mobileOpen,onFiles:addFiles,onText:addText});
    useClipboardFiles({disabled:isLoading||mobileOpen,onFiles:addFiles});
    const closeSidebar=useCallback(()=>{
        if(window.matchMedia("(min-width: 900px)").matches)setDesktopOpen(false);
        else setMobileOpen(false);
        requestAnimationFrame(()=>{
            const rail=document.querySelector<HTMLButtonElement>(".nx-rail-toggle");
            (rail?.offsetWidth?rail:toggleRef.current)?.focus({preventScroll:true});
        });
    },[]);
    const toggleSidebar=useCallback(()=>{
        if(window.matchMedia("(min-width: 900px)").matches){setDesktopOpen(v=>!v);requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>(".nx-sidebar-close")?.focus());}
        else setMobileOpen(v=>!v);
    },[]);
    const onSelect=useCallback(()=>{setMobileOpen(false);if(!window.matchMedia("(min-width: 900px)").matches)requestAnimationFrame(()=>toggleRef.current?.focus({preventScroll:true}));},[]);
    const onNew=useCallback(()=>{if(isLoading||!currentSessionId)return;createSession();onInputChange("");setMobileOpen(false);focusComposer();},[isLoading,currentSessionId,createSession,onInputChange]);
    const openSearch=useCallback(()=>{setMobileOpen(false);setSearchOpen(true);},[]);
    const closeSearch=useCallback(()=>setSearchOpen(false),[]);
    const onPrompt=useCallback((prompt:string)=>{onInputChange(prompt);focusComposer();},[onInputChange]);
    useEffect(()=>{
        const receive=(e:KeyboardEvent)=>{
            if(document.querySelector("dialog[open]")||e.defaultPrevented)return;
            if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch();}
            if(e.key==="Escape"&&mobileOpen){setMobileOpen(false);toggleRef.current?.focus({preventScroll:true});}
        };
        window.addEventListener("keydown",receive);
        return ()=>window.removeEventListener("keydown",receive);
    },[mobileOpen,openSearch]);
    useEffect(()=>{
        const media=window.matchMedia("(min-width: 900px)");
        const change=()=>{setIsDesktop(media.matches);if(media.matches)setMobileOpen(false);};
        change();
        media.addEventListener("change",change);
        return ()=>media.removeEventListener("change",change);
    },[]);

    useEffect(()=>{
        if(mobileOpen)document.querySelector<HTMLButtonElement>(".nx-sidebar-close")?.focus({preventScroll:true});
    },[mobileOpen]);

    useEffect(()=>{
        if(previousId.current!==null && previousId.current!==currentSessionId){
            latest.current.files.forEach(f=>{if(f.url?.startsWith("blob:"))URL.revokeObjectURL(f.url);});
            latest.current.onFilesChange([]);
            latest.current.onInputChange("");
            setImageMode(false);
            setNotice("");
        }
        previousId.current=currentSessionId;
    },[currentSessionId]);
    useEffect(()=>{
        const viewport=window.visualViewport;
        if(!viewport)return;
        const resize=()=>{
            const keyboard=viewport.scale===1&&window.innerHeight-viewport.height>100;
            if(keyboard)shell.current?.style.setProperty("--nx-view",Math.floor(viewport.height)+"px");
            else shell.current?.style.removeProperty("--nx-view");
        };
        resize();
        viewport.addEventListener("resize",resize);
        return ()=>viewport.removeEventListener("resize",resize);
    },[]);

    return <main ref={shell} className="nx-app-shell spectrum" data-drafting={!!input.trim()||imageMode} data-motion={preferences.motion} data-desktop-open={desktopOpen} data-mobile-open={mobileOpen} data-has-messages={hasMessages} data-working={isLoading}>
        {mobileOpen&&<button className="nx-mobile-scrim" aria-label="Close navigation" onClick={closeSidebar}/>}
        <WorkspaceSidebar settings={settings} allowance={usage.allowance} onExpand={toggleSidebar} id="nx-sidebar" onClose={closeSidebar} onSelect={onSelect} onNew={onNew} busy={isLoading||!currentSessionId} searchOpen={searchOpen} onSearchOpen={openSearch} onSearchClose={closeSearch}/>
        <section className="nx-workspace" aria-label="Nexus chat workspace" inert={mobileOpen}>
            <Atmosphere particles={preferences.motion&&!hasMessages&&!isLoading&&!mobileOpen}/>
            <header className="nx-workspace-header">
                <div className="nx-header-leading">
                    <button ref={toggleRef} className="nx-icon-button nx-nav-toggle" type="button" onClick={toggleSidebar} aria-label="Toggle sidebar" aria-controls="nx-sidebar" aria-expanded={isDesktop?desktopOpen:mobileOpen}><span className="nx-toggle-closed"><PanelLeftOpen size={20} strokeWidth={1.65}/></span><span className="nx-toggle-open"><PanelLeftClose size={20} strokeWidth={1.65}/></span></button>
                    <div className="nx-current-conversation"><BrandMark/><span>{hasMessages?(currentSession?.title||"Conversation"):"Nexus"}<small>{hasMessages?"":"Automatic routing"}</small></span></div>
                </div>
                <div className="nx-header-trailing"><Link href="/pro" className="nx-header-pro">Nexus Pro</Link><button type="button" className="nx-icon-button nx-header-new" onClick={onNew} disabled={isLoading||!currentSessionId} aria-label="New conversation"><SquarePen size={20} strokeWidth={1.65}/></button></div>
            </header>
            <div className="nx-scroll-region" ref={scrollRef}>
                <div ref={contentRef} className={hasMessages?"nx-thread":"nx-empty-region"}>
                    {hasMessages?<MessageList messages={messages}/>:<WorkspaceHome suggestions={preferences.suggestions&&!imageMode} onPrompt={onPrompt}/>}
                </div>
            </div>
            {hasMessages&&!isAtBottom&&<button className="nx-jump" type="button" onClick={()=>scrollToBottom(false)}><ArrowDown size={16}/> Jump to latest</button>}
            <div className="nx-composer-dock">
                {historyError&&<p className="nx-composer-notice" role="alert">{historyError}</p>}
                <UsageStripContent {...usage}/>
                <Composer key={currentSessionId} imageMode={imageMode} setImageMode={setImageMode} enterToSend={preferences.enterToSend}
                    notice={notice} setNotice={setNotice} onAddFiles={addFiles} value={input} files={files} onChange={onInputChange} onFilesChange={onFilesChange} onSend={()=>{onSend(imageMode,preferences.nearby);setImageMode(false);}} loading={isLoading} unavailable={!currentSessionId} onStop={onStop} allowance={usage.allowance}/>
                <p className="nx-disclaimer">Nexus may make mistakes. Verify important information.</p>
            </div>
        </section>
        {isDragging&&<div className="nx-drop-overlay"><div><Paperclip size={30}/><strong>Drop files to attach</strong><span>Images, documents and text</span></div></div>}
    </main>;
}
