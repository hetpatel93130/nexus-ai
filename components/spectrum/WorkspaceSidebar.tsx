"use client";
import { useDeferredValue, useMemo, useState, memo } from "react";
import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import { ArrowUpRight, CircleHelp, LogIn, LogOut, MessageSquare, PanelLeftClose, SquarePen, Search, Settings2, Pencil, Trash2, UserRound, ArrowLeft, ChevronRight, Sparkles } from "lucide-react";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";
import { HELP_CONTENT, type HelpTopic } from "@/components/help/helpContent";
import { Brand } from "./Brand";
import SpectrumDialog from "./Dialog";
import { groupHistory } from "./historyGroups";

type Modal="search"|"settings"|"help"|"rename"|"delete"|null;

interface SidebarProps {
    id:string;
    onClose:()=>void;
    onSelect:()=>void;
    onNew:()=>void;
    busy:boolean;
    searchOpen:boolean;
    onSearchOpen:()=>void;
    onSearchClose:()=>void;
}

function Sidebar({id,onClose,onSelect,onNew,busy,searchOpen,onSearchOpen,onSearchClose}:SidebarProps) {
    const {sessions,currentSessionId,selectSession,renameSession,deleteSession}=useChatSessionContext();
    const {data,status}=useSession();
    const [modal,setModal]=useState<Modal>(null);
    const [query,setQuery]=useState("");
    const [limit,setLimit]=useState(40);
    const [target,setTarget]=useState<{id:string;title:string}|null>(null);
    const [title,setTitle]=useState("");
    const [topic,setTopic]=useState<HelpTopic|null>(null);
    const deferred=useDeferredValue(query);
    const effectiveModal=searchOpen?"search":modal;
    const rows=useMemo(()=>{
        const q=deferred.trim().toLowerCase();
        return q?sessions.filter(s=>s.title.toLowerCase().includes(q)||s.messages.some(m=>m.message.toLowerCase().includes(q))):sessions;
    },[sessions,deferred]);
    function closeModal(){setModal(null);onSearchClose();setTopic(null);setQuery("");setTarget(null);}
    function select(id:string){if(busy)return;selectSession(id);closeModal();onSelect();}
    const groups=useMemo(()=>groupHistory(sessions.slice(0,limit)),[sessions,limit]);
    const who=data?.user?.name||data?.user?.email||"Guest";
    return <>
        <aside id={id} className="nx-sidebar" aria-label="Workspace navigation">
            <div className="nx-sidebar-brand"><Brand/><button type="button" className="nx-icon-button nx-sidebar-close" onClick={onClose} aria-label="Close sidebar"><PanelLeftClose size={19} strokeWidth={1.65}/></button></div>
            <div className="nx-sidebar-main">
                <button type="button" className="nx-new-chat" onClick={onNew} disabled={busy}><SquarePen size={18} strokeWidth={1.65}/> New conversation</button>
                <button type="button" className="nx-sidebar-action" onClick={onSearchOpen}><Search size={18} strokeWidth={1.7}/> Search chats <kbd title="Command or Control + K">⌘ / Ctrl K</kbd></button>
            </div>
            <div className="nx-history-label">Conversations <span>{sessions.length}</span></div>
            <div className="nx-history">
                {sessions.length===0?<p className="nx-history-empty">Your conversations will appear here.</p>:groups.map(([label,items])=><section key={label} className="nx-history-group" aria-label={label}><h3>{label}</h3>{items.map(s=><div key={s.id} className="nx-history-row" data-active={s.id===currentSessionId}>
                    <button type="button" className="nx-history-item" aria-current={s.id===currentSessionId?"page":undefined} title={s.title} onClick={()=>select(s.id)} disabled={busy}><MessageSquare size={16} strokeWidth={1.65}/><span>{s.title||"New conversation"}</span></button>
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
                <Link href="/pro" className="nx-sidebar-pro"><span className="nx-pro-icon"><Sparkles size={19} strokeWidth={1.6}/></span><span className="nx-pro-label"><strong>Nexus Pro</strong><small>₹300 / month</small></span><ArrowUpRight size={15} strokeWidth={1.65}/></Link>
                <button className="nx-sidebar-account" type="button" onClick={()=>setModal("settings")}><span className="nx-account-avatar"><UserRound size={19} strokeWidth={1.7}/></span><span><strong>{status==="loading"?"Loading account…":who}</strong><small>{status==="authenticated"?"Your account":"Sign in to sync"}</small></span><ChevronRight size={17}/></button>
            </div>
        </aside>
        {effectiveModal==="search"&&<SpectrumDialog title="Search conversations" onClose={closeModal}>
            <label className="nx-search-field"><Search size={19}/><input autoFocus aria-label="Search conversations" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a conversation" onKeyDown={e=>{if(e.key==="Enter"&&rows[0])select(rows[0].id);}}/></label>
            <div className="nx-dialog-results">{rows.length?rows.slice(0,100).map(s=><button key={s.id} type="button" className="nx-dialog-row" disabled={busy} onClick={()=>select(s.id)}><MessageSquare size={17}/><span>{s.title}</span><ChevronRight size={16}/></button>):<p>No conversations match your search.</p>}</div>
        </SpectrumDialog>}
        {effectiveModal==="settings"&&<SpectrumDialog title="Settings" onClose={closeModal}>
            <div className="nx-account-summary"><span className="nx-account-avatar"><UserRound size={24}/></span><div><strong>{who}</strong><p>{status==="authenticated"?data?.user?.email:"Sign in to save conversations to your account."}</p></div></div>
            <div className="nx-settings-group"><h3>Account</h3>{status==="authenticated"?<button className="nx-dialog-row" type="button" disabled={busy} onClick={()=>void signOut({callbackUrl:"/chat"})}><LogOut size={18}/><span>Sign out</span></button>:<button className="nx-dialog-row" type="button" disabled={status==="loading"||busy} onClick={()=>void signIn("google",{callbackUrl:"/chat"})}><LogIn size={18}/><span>Sign in with Google</span></button>}</div>
            <div className="nx-settings-group"><h3>Membership</h3><Link href="/pro" className="nx-dialog-row"><ArrowUpRight size={18}/><span>Manage plan and usage</span><ChevronRight size={16}/></Link></div>
            <div className="nx-settings-group"><h3>Information</h3><button type="button" className="nx-dialog-row" onClick={()=>{setTopic("release");setModal("help");}}><CircleHelp size={18}/><span>About Nexus and release notes</span><ChevronRight size={16}/></button>
            <p className="nx-dialog-note">Motion automatically follows your device's reduced-motion preference.</p></div>
        </SpectrumDialog>}
        {effectiveModal==="help"&&<SpectrumDialog title={topic?HELP_CONTENT[topic].title:"Help & information"} onClose={closeModal}>
            {topic?<div className="nx-help-detail"><button className="nx-link" type="button" onClick={()=>setTopic(null)}><ArrowLeft size={15}/> All topics</button>{HELP_CONTENT[topic].sections.map(section=><section key={section.heading}><h3>{section.heading}</h3>{section.body.map(body=><p key={body}>{body}</p>)}</section>)}{topic==="support"&&<a className="nx-button nx-button--secondary" href="mailto:support@nexusai.app">Email support <ArrowUpRight size={16}/></a>}</div>:
            (Object.keys(HELP_CONTENT) as HelpTopic[]).map(key=><button type="button" className="nx-dialog-row" key={key} onClick={()=>setTopic(key)}><span>{HELP_CONTENT[key].title}</span><ChevronRight size={17}/></button>)}
        </SpectrumDialog>}
        {effectiveModal==="rename"&&target&&<SpectrumDialog title="Rename conversation" onClose={closeModal}><form onSubmit={e=>{e.preventDefault();if(title.trim()){renameSession(target.id,title.trim());closeModal();}}}><input className="nx-text-field" aria-label="Conversation name" autoFocus required maxLength={100} value={title} onChange={e=>setTitle(e.target.value)}/><div className="nx-dialog-buttons"><button type="button" className="nx-button nx-button--secondary" onClick={closeModal}>Cancel</button><button type="submit" className="nx-button nx-button--primary" disabled={!title.trim()}>Save</button></div></form></SpectrumDialog>}
        {effectiveModal==="delete"&&target&&<SpectrumDialog title="Delete conversation?" onClose={closeModal}><p className="nx-dialog-note">“{target.title}” will be removed from your conversation history.</p><div className="nx-dialog-buttons"><button type="button" className="nx-button nx-button--secondary" onClick={closeModal}>Cancel</button><button type="button" className="nx-button nx-button--danger" onClick={()=>{deleteSession(target.id);closeModal();}}>Delete</button></div></SpectrumDialog>}
    </>;
}

export default memo(Sidebar);
