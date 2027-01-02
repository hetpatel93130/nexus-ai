"use client";
import { useEffect, useRef, useMemo, useState, memo } from "react";
import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import { Calculator, ImageIcon, MapPin, CodeXml, Globe, ArrowUpRight, CircleHelp, LogIn, LogOut, MessageSquare, PanelLeftOpen, PanelLeftClose, SquarePen, Search, Settings2, Pencil, Trash2, UserRound, ArrowLeft, ChevronRight, Sparkles } from "lucide-react";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";
import { HELP_CONTENT, type HelpTopic } from "@/components/help/helpContent";
import LegalLinks, {contact,supportAddress} from "@/components/help/LegalLinks";
import type { WorkspaceSettings, Preferences } from "@/hooks/useWorkspacePreferences";
import type { Allowance } from "@/lib/server/usage/EntitlementPolicy";
import { Brand } from "./Brand";
import SpectrumDialog from "./Dialog";
import { groupHistory } from "./historyGroups";

import type { Message } from "@/types/chat";

function HistoryIcon({messages}:{messages: Message[]}) {
    const reply = messages.find(m=>m.sender==="ai");
    const r = reply?.routing;
    const Icon = r?.calculator ? Calculator : reply?.image ? ImageIcon :
        r?.maps || r?.places?.length ? MapPin : r?.task==="code" ? CodeXml :
        r?.sources?.length ? Globe : MessageSquare;
    return <Icon aria-hidden="true" size={16} strokeWidth={1.65}/>;
}

type Modal="search"|"settings"|"help"|"rename"|"delete"|null;

interface SidebarProps {
    settings:WorkspaceSettings;
    allowance:Allowance|null;
    onExpand:()=>void;
    id:string;
    onClose:()=>void;
    onSelect:()=>void;
    onNew:()=>void;
    busy:boolean;
    searchOpen:boolean;
    onSearchOpen:()=>void;
    onSearchClose:()=>void;
}

const switches:[keyof Preferences,string,string][]=[
    ["motion","Ambient motion","Follow device motion limits or pause the background."],
    ["suggestions","Starter prompts","Show suggestions on new chats."],
    ["enterToSend","Enter to send","Use Shift + Enter for a new line when enabled."],
    ["nearby","Nearby results","Ask for location on local queries. Browser permission is required."]
];

function Sidebar({id,settings,allowance,onExpand,onClose,onSelect,onNew,busy,searchOpen,onSearchOpen,onSearchClose}:SidebarProps) {
    const {sessions,currentSessionId,selectSession,renameSession,deleteSession}=useChatSessionContext();
    const {data,status}=useSession();
    const [modal,setModal]=useState<Modal>(null);
    const [query,setQuery]=useState("");
    const [limit,setLimit]=useState(40);
    const [target,setTarget]=useState<{id:string;title:string}|null>(null);
    const [title,setTitle]=useState("");
    const [topic,setTopic]=useState<HelpTopic|null>(null);
    const [index,setIndex]=useState(0);
    const [saving,setSaving]=useState(false);
    const [failure,setFailure]=useState("");
    const results=useRef<HTMLDivElement>(null);
    const search=useRef<HTMLInputElement>(null);
    const pro=allowance?.plan==="pro";
    useEffect(()=>{if(searchOpen)search.current?.focus();},[searchOpen]);
    useEffect(()=>{
        results.current?.querySelector('[data-highlight="true"]')?.scrollIntoView({block:"nearest"});
    },[index,query]);
    const effectiveModal=searchOpen?"search":modal;
    const rows=useMemo(()=>{
        const q=query.trim().toLowerCase();
        return q?sessions.filter(s=>s.title.toLowerCase().includes(q)||s.messages.some(m=>m.message.toLowerCase().includes(q))):sessions;
    },[sessions,query]);
    function closeModal(){setFailure("");setIndex(0);setModal(null);onSearchClose();setTopic(null);setQuery("");setTarget(null);}
    function select(id:string){if(busy)return;selectSession(id);closeModal();onSelect();}
    async function saveChange(action:"rename"|"delete"){
        if(!target||saving||busy)return;
        setSaving(true);
        setFailure("");
        try {
            if(action==="rename")await renameSession(target.id,title.trim());
            else await deleteSession(target.id);
            closeModal();
        }catch{setFailure("Could not "+action+" this conversation. Check your connection or browser storage and try again.");}
        finally{setSaving(false);}
    }
    const groups=useMemo(()=>groupHistory(sessions.slice(0,limit)),[sessions,limit]);
    const who=data?.user?.name||data?.user?.email||"Guest";
    return <>
        <nav className="nx-rail" aria-label="Compact navigation">
            <button className="nx-icon-button nx-rail-toggle" title="Open sidebar" aria-label="Toggle sidebar" aria-controls={id} aria-expanded={false} onClick={onExpand}><PanelLeftOpen size={20}/></button>
            <button className="nx-icon-button" title="New conversation" aria-label="New conversation" disabled={busy} onClick={onNew}><SquarePen size={20}/></button>
            <button className="nx-icon-button" title="Search chats" aria-label="Search chats" onClick={onSearchOpen}><Search size={20}/></button>
            <Link className="nx-icon-button" href="/pro" aria-label="Nexus Pro" title="Nexus Pro"><Sparkles size={20}/></Link>
            <button className="nx-icon-button" title="Help & information" aria-label="Help & information" onClick={()=>setModal("help")}><CircleHelp size={20}/></button>
            <button className="nx-icon-button" title="Settings" aria-label="Settings" onClick={()=>setModal("settings")}><Settings2 size={20}/></button>
        </nav>
        <aside id={id} className="nx-sidebar" aria-label="Workspace navigation">
            <div className="nx-sidebar-brand"><Brand/><button type="button" className="nx-icon-button nx-sidebar-close" onClick={onClose} aria-label="Close sidebar"><PanelLeftClose size={19} strokeWidth={1.65}/></button></div>
            <div className="nx-sidebar-main">
                <button type="button" className="nx-new-chat" onClick={onNew} disabled={busy}><SquarePen size={18} strokeWidth={1.65}/> New conversation</button>
                <button type="button" className="nx-sidebar-action" onClick={onSearchOpen}><Search size={18} strokeWidth={1.7}/> Search chats <kbd title="Command or Control + K">⌘ / Ctrl K</kbd></button>
            </div>
            <div className="nx-history-label">Conversations <span>{sessions.length}</span></div>
            <div className="nx-history">
                {sessions.length===0?<p className="nx-history-empty">Your conversations will appear here.</p>:groups.map(([label,items])=><section key={label} className="nx-history-group" aria-label={label}><h3>{label}</h3>{items.map(s=><div key={s.id} className="nx-history-row" data-active={s.id===currentSessionId}>
                    <button type="button" className="nx-history-item" aria-current={s.id===currentSessionId?"page":undefined} title={s.title} onClick={()=>select(s.id)} disabled={busy}><HistoryIcon messages={s.messages}/><span>{s.title||"New conversation"}</span></button>
                    <div className="nx-history-actions">
                        <button className="nx-mini-button" type="button" aria-label={`Rename ${s.title}`} disabled={busy} onClick={()=>{setTarget(s);setTitle(s.title);setModal("rename");}}><Pencil size={14} strokeWidth={1.65}/></button>
                        <button className="nx-mini-button" type="button" aria-label={`Delete ${s.title}`} disabled={busy} onClick={()=>{setTarget(s);setModal("delete");}}><Trash2 size={14} strokeWidth={1.65}/></button>
                    </div>
                </div>)}</section>)}
                {sessions.length>limit&&<button type="button" className="nx-sidebar-action" onClick={()=>setLimit(n=>n+40)}>Show more</button>}
            </div>
            <div className="nx-sidebar-footer">
                <button type="button" className="nx-sidebar-action" onClick={()=>setModal("settings")}><Settings2 size={19} strokeWidth={1.7}/> Settings</button>
                <button type="button" className="nx-sidebar-action" onClick={()=>setModal("help")}><CircleHelp size={19} strokeWidth={1.7}/> Help &amp; information</button>
                <Link href="/pro" className="nx-sidebar-pro"><span className="nx-pro-icon"><Sparkles size={19} strokeWidth={1.6}/></span><span className="nx-pro-label"><strong>Nexus Pro</strong><small>{pro?"Manage subscription":"₹300 / month"}</small></span><ArrowUpRight size={15} strokeWidth={1.65}/></Link>
                <button className="nx-sidebar-account" type="button" onClick={()=>setModal("settings")}><span className="nx-account-avatar"><UserRound size={19} strokeWidth={1.7}/></span><span><strong>{status==="loading"?"Loading account…":who}</strong><small>{status==="authenticated"?"Your account":"Sign in to sync"}</small></span><ChevronRight size={17}/></button>
            </div>
        </aside>
        {effectiveModal==="search"&&<SpectrumDialog title="Search conversations" onClose={closeModal}>
            <div className="nx-search-field"><Search size={19}/>
                <input ref={search} autoFocus aria-label="Search conversations" value={query}
                    aria-controls="nx-results" aria-activedescendant={rows[index]?"nx-result-"+index:undefined}
                    onChange={e=>{setIndex(0);setQuery(e.target.value);}} placeholder="Find a conversation"
                    onKeyDown={e=>{
                        if(!rows.length||e.nativeEvent.isComposing)return;
                        if(e.key==="Enter"&&rows[index])select(rows[index].id);
                        if(e.key==="ArrowDown"||e.key==="ArrowUp"){
                            e.preventDefault();
                            setIndex(i=>(i+(e.key==="ArrowDown"?1:-1)+rows.length)%rows.length);
                        }
                    }}/>
                {query&&<button type="button" className="nx-link" onClick={()=>{setQuery("");setIndex(0);search.current?.focus();}}>Clear</button>}
            </div>
            <div className="nx-dialog-results" id="nx-results" ref={results}>{rows.length?rows.map((s,i)=>
                <button key={s.id} id={"nx-result-"+i} type="button" data-highlight={index===i} className="nx-dialog-row" disabled={busy}
                    onClick={()=>select(s.id)}><HistoryIcon messages={s.messages}/><span>{s.title}</span><ChevronRight size={16}/></button>
            ):<p>No conversations match your search.</p>}</div>
        </SpectrumDialog>}
        {effectiveModal==="settings"&&<SpectrumDialog title="Settings" onClose={closeModal}>
            <div className="nx-account-summary"><span className="nx-account-avatar"><UserRound size={24}/></span><div><strong>{who}</strong><p>{status==="authenticated"?data?.user?.email:"Signing in imports guest chats from this browser."}</p></div></div>
            <div className="nx-settings-group"><h3>Account</h3>{status==="authenticated"?<button className="nx-dialog-row" type="button" disabled={busy} onClick={()=>void signOut({callbackUrl:"/chat"})}><LogOut size={18}/><span>Sign out</span></button>:<button className="nx-dialog-row" type="button" disabled={status==="loading"||busy} onClick={()=>void signIn("google",{callbackUrl:"/chat"})}><LogIn size={18}/><span>Sign in with Google</span></button>}</div>
            <div className="nx-settings-group"><h3>On this device</h3>
                {switches.map(([key,label,description])=><button key={key} type="button" className="nx-dialog-row nx-setting"
                    role="switch" aria-checked={settings.preferences[key]} aria-label={label} onClick={()=>settings.toggle(key)}>
                    <span>{label}<small>{description}</small></span><i aria-hidden="true"/>
                </button>)}
                {settings.temporary&&<p role="status" className="nx-dialog-note">Storage is unavailable. Changes only apply until you reload.</p>}
            </div>
            <div className="nx-settings-group"><h3>Membership</h3>
                {allowance&&<p className="nx-dialog-note">{pro?"Pro":"Free"} · {allowance.messagesLeft} messages and {allowance.imagesLeft} images left</p>}
                <Link href="/pro" className="nx-dialog-row"><ArrowUpRight size={18}/><span>Manage plan and usage</span><ChevronRight size={16}/></Link></div>
            <div className="nx-settings-group"><h3>Information</h3><button type="button" className="nx-dialog-row" onClick={()=>{setTopic("release");setModal("help");}}><CircleHelp size={18}/><span>About Nexus and release notes</span><ChevronRight size={16}/></button>
            <LegalLinks external/></div>
        </SpectrumDialog>}
        {effectiveModal==="help"&&<SpectrumDialog title={topic?HELP_CONTENT[topic].title:"Help & information"} onClose={closeModal}>
            {topic?<div className="nx-help-detail"><button className="nx-link" type="button" onClick={()=>setTopic(null)}><ArrowLeft size={15}/> All topics</button>{HELP_CONTENT[topic].sections.map(section=><section key={section.heading}><h3>{section.heading}</h3>{section.body.map(body=><p key={body}>{body}</p>)}</section>)}{["support","bug","feature"].includes(topic)&&<>
                <a className="nx-button nx-button--secondary" href={contact(HELP_CONTENT[topic].title)}>Open email draft <ArrowUpRight size={16}/></a>
                <p>{supportAddress}</p></>}</div>:
            (Object.keys(HELP_CONTENT) as HelpTopic[]).map(key=>key==="terms"||key==="privacy"?
                <Link className="nx-dialog-row" target="_blank" rel="noopener noreferrer" key={key} href={"/"+key}><span>{HELP_CONTENT[key].title}</span><ArrowUpRight size={17}/></Link>:<button type="button" className="nx-dialog-row" key={key} onClick={()=>setTopic(key)}><span>{HELP_CONTENT[key].title}</span><ChevronRight size={17}/></button>)}
            {!topic&&<Link className="nx-dialog-row" target="_blank" rel="noopener noreferrer" href="/legal"><span>Legal, refunds and contact</span><ArrowUpRight size={17}/></Link>}
        </SpectrumDialog>}
        {effectiveModal==="rename"&&target&&<SpectrumDialog title="Rename conversation" onClose={closeModal}><form onSubmit={e=>{e.preventDefault();if(title.trim()){void saveChange("rename");}}}><input className="nx-text-field" aria-label="Conversation name" autoFocus required maxLength={100} value={title} onChange={e=>setTitle(e.target.value)}/>{failure&&<p role="alert">{failure}</p>}<div className="nx-dialog-buttons"><button type="button" className="nx-button nx-button--secondary" onClick={closeModal}>Cancel</button><button type="submit" className="nx-button nx-button--primary" disabled={!title.trim()||saving}>Save</button></div></form></SpectrumDialog>}
        {effectiveModal==="delete"&&target&&<SpectrumDialog title="Delete conversation?" onClose={closeModal}><p className="nx-dialog-note">“{target.title}” will be removed from your conversation history.</p>{failure&&<p role="alert">{failure}</p>}<div className="nx-dialog-buttons"><button type="button" className="nx-button nx-button--secondary" onClick={closeModal}>Cancel</button><button type="button" className="nx-button nx-button--danger" disabled={saving} onClick={()=>{void saveChange("delete");}}>Delete</button></div></SpectrumDialog>}
    </>;
}

export default memo(Sidebar);
