"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { resultText } from "./messages/reply";
import { locationService } from "@/lib/services/LocationService";
import Layout from "./layout/Layout";
import { examples } from "@/components/spectrum/examples";
import type { Message, ChatAttachment } from "@/types/chat";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";
import { refreshAllowance } from "@/hooks/useAllowance";
import { useRouter } from "next/navigation";


export default function ChatContainer() {
    const { messages, updateMessages, currentSessionId } = useChatSessionContext();
    const router=useRouter();

    const messagesRef = useRef<Message[]>([]);
    const activeAiMessageId = useRef<number | null>(null);

    const abortControllerRef = useRef<AbortController | null>(null);
    const streamBufferRef = useRef("");
    const lastFlush=useRef(0);
    const animationFrameRef = useRef<number | null>(null);

    const [input, _setInput] = useState("");

    const inputRef = useRef("");

    const setInput = useCallback((value: string) => {
        inputRef.current = value;
        _setInput(value);
    }, []);
    // Landing examples remain editable drafts, never automatically sent.
    useEffect(() => {
        const url = new URL(window.location.href);
        const example = examples.find(item => item.id === url.searchParams.get("example"));
        if (!example) return;
        if (!inputRef.current.trim()) setInput(example.prompt);
        url.searchParams.delete("example");
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }, [setInput]);
    const [files, setFiles] = useState<ChatAttachment[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const stopGeneration = useCallback(() => {
        abortControllerRef.current?.abort();
    }, []);

    useEffect(() => {
        messagesRef.current = messages;
    }, [messages]);

    // ================= STREAM FLUSH =================
    const flushStream = useCallback(() => {
        animationFrameRef.current = null;

        const text = streamBufferRef.current;

        const updated = messagesRef.current.map((m) =>
            m.id === activeAiMessageId.current
                ? {
                    ...m,
                    message: text,
                    status: "streaming" as const,
                }
                : m
        );

        messagesRef.current = updated;
        updateMessages(updated);
    }, [updateMessages]);

    const scheduleFlush = useCallback(() => {
        if (animationFrameRef.current !== null) return;

        // Coalesce bursts before re-parsing Markdown. Completion always bypasses the queue.
        const paint=(now:number)=>{
            const interval=streamBufferRef.current.length>4000?90:38;
            if(now-lastFlush.current<interval){
                animationFrameRef.current=requestAnimationFrame(paint);
                return;
            }
            lastFlush.current=now;
            flushStream();
        };
        animationFrameRef.current=requestAnimationFrame(paint);
    }, [flushStream]);

    const sendMessage = useCallback(async (imageMode=false, nearby=false, retry?:Message) => {
        const content = (retry?.message ?? inputRef.current).trim();
        const uploads=retry ? retry.attachments ?? [] : files;
        if (!currentSessionId || !content || isLoading || abortControllerRef.current) return;
        const controller = new AbortController();
        const {signal}=controller;
        abortControllerRef.current=controller;
        streamBufferRef.current = "";

        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
            animationFrameRef.current = null;
        }

        const userMessage: Message = {
            id: Date.now(),
            sender: "user",
            message: content,
            attachments: uploads, imageRequest:imageMode,
            status: "complete",
        };

        const aiId = Date.now() + 1;
        activeAiMessageId.current = aiId;

        const thinkingMessage: Message = {
            id: aiId,
            sender: "ai",
            message: "",
            status: "thinking",
            activity:imageMode?"Creating your image":uploads.length?"Reading your files":"Thinking",
            imageRequest:imageMode,
        };


        const updatedMessages = [
            ...messagesRef.current,
            userMessage,
            thinkingMessage,
        ];


        messagesRef.current = updatedMessages;
        updateMessages(updatedMessages);

        if(!retry){setInput("");setFiles([]);}
        if(!retry)uploads.forEach(a=>{if(a.url?.startsWith("blob:"))URL.revokeObjectURL(a.url);});
        setIsLoading(true);

        try {
            const check = async (response: Response) => {
                if (response.ok) return;
                if(response.status===402 && response.headers.get("X-Nexus-Error")==="upgrade_required") router.push("/pro");
                if(response.status===413) throw new Error("The upload is too large. Try a smaller file.");
                const message=response.headers.get("content-type")?.includes("text/plain") ? await response.text() : "";
                throw new Error(message || "Nexus could not complete your request. Please try again.");
            };
            if(imageMode) {
                const response=await fetch("/api/image",{
                    method:"POST",signal,headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({prompt:content})
                });
                await check(response);
                const result=await response.json();
                if(!result.b64 && !result.url) throw new Error("No image was returned. Please try again.");
                const updated=messagesRef.current.map(m=>m.id===aiId?{
                    ...m,status:"complete" as const,
                    routing:result.apiModel?{provider:result.provider,model:result.apiModel,apiModel:result.apiModel,task:"Image generation",score:0,fallback:false}:undefined,
                    image:{base64:result.b64,url:result.url,mediaType:result.mediaType,revisedPrompt:result.revisedPrompt}
                }:m);
                messagesRef.current=updated;
                updateMessages(updated);
                return;
            }
            let location;
            if (nearby && /\b(near\s+me|nearby|nearest|directions?|route|navigate|around\s+me)\b/i.test(content)) {
                location=await Promise.race([
                    locationService.getCurrentLocation().catch(()=>undefined),
                    new Promise<undefined>(resolve=>signal.addEventListener("abort",()=>resolve(undefined),{once:true}))
                ]);
                signal.throwIfAborted();
            }
            // Regenerate against the original context, keeping both replies in history.
            const context=retry ? [...updatedMessages.slice(0,-4),userMessage] : updatedMessages;
            const payload = context.filter(m=>!m.stopped && m.status!=="thinking" && m.status!=="error" && m.message.trim())
                .slice(-200).map(m=>({role:m.sender==="user"?"user":"assistant",content:m.message}));
            let response:Response;
            if (uploads.length) {
                const body=new FormData();
                body.append("messages",JSON.stringify(payload));
                if(location) body.append("location",JSON.stringify(location));
                for(const {file} of uploads) body.append("files",file,file.name);
                response=await fetch("/api/chat",{method:"POST",signal,body});
            } else {
                response=await fetch("/api/chat",{
                    method:"POST",signal,headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({messages:payload,location})
                });
            }
            await check(response);
            if (!response.body) throw new Error("Response interrupted. Please try again.");
            const reader=response.body.getReader();
            const decoder = new TextDecoder();

            let aiText = "";
            streamBufferRef.current = "";

            let pending = "";
            let terminal = false;
            while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                pending += decoder.decode(value, { stream: true });
                const lines = pending.split("\n");
                pending = lines.pop() ?? "";

                for (const line of lines) {
                    
                    if (!line.trim()) continue;
                    const event = JSON.parse(line);
                    if (event.type === "error") throw new Error(event.data);
                    if (event.type === "done") terminal = true;
                    if(event.type==="status" && !aiText && typeof event.data==="string" && event.data!=="Analyzing request"){
                        messagesRef.current=messagesRef.current.map(m=>m.id===aiId?{...m,activity:event.data}:m);
                        updateMessages(messagesRef.current);
                    }

                    // ================= TOKEN STREAM =================
                    if (event.type === "token") {
                        aiText += event.data;
                        streamBufferRef.current = aiText;

                        scheduleFlush();
                    }

                    if(event.type==="image") {
                        const data=event.data;
                        const mediaType=["image/png","image/jpeg","image/webp"].includes(data.imageMediaType)?data.imageMediaType:"image/png";
                        const updated=messagesRef.current.map(m=>m.id===activeAiMessageId.current?{
                            ...m,status:"streaming" as const,image:{url:data.imageUrl,base64:data.imageBase64,mediaType,revisedPrompt:data.revisedPrompt},
                        }:m);
                        messagesRef.current=updated;
                        updateMessages(updated);
                    }

                    // ================= ROUTING =================
                    if (event.type === "routing") {

                        const routing = event.data;

                        const updated = messagesRef.current.map((m) =>
                            m.id === activeAiMessageId.current
                                ? {
                                    ...m,

                                    activity:routing.task==="code"?"Reviewing code":routing.sources?.length?"Reviewing sources":"Thinking",
                                    routing: {
                                        task:routing.task,
                                        omittedContextMessages:routing.omittedContextMessages,
                                        provider: routing.provider,
                                        model: routing.model,
                                        apiModel: routing.apiModel,
                                        score: routing.score ?? 0,
                                        latency: routing.latency,
                                        fallback: routing.fallback ?? false,

                                        sources: routing.sources,
                                        maps: routing.maps,
                                        places: routing.places,
                                        weather: routing.weather,
                                        calculator: routing.calculator,
                                    },
                                }
                                : m
                        );

                        messagesRef.current = updated;
                        updateMessages(updated);
                    }

                }
            }
            if (!terminal || pending.trim()) throw new Error("Response interrupted. Please try again.");
            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current);
                animationFrameRef.current = null;
            }

            const answer=messagesRef.current.find(m=>m.id===aiId);
            if(!aiText.trim()&&!answer?.image&&!answer?.routing?.calculator&&!answer?.routing?.maps&&!answer?.routing?.weather){
                throw new Error("No answer arrived. Try again.");
            }
            // ================= FINAL UPDATE =================
            const finalMessages = messagesRef.current.map((m) =>
                m.id === activeAiMessageId.current
                    ? {
                        ...m,
                        message: aiText || resultText(m),
                        status: "complete" as const,
                        routing: m.routing,
                    }
                    : m
            );

            messagesRef.current = finalMessages;
            updateMessages(finalMessages);

            activeAiMessageId.current = null;
        } catch (err) {
            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current);
                animationFrameRef.current = null;
            }

            if (
                err instanceof DOMException &&
                err.name === "AbortError"
            ) {
                const stoppedMessages = messagesRef.current.map((m) =>
                    m.id === activeAiMessageId.current
                        ? {
                            ...m,
                            message: streamBufferRef.current || "Generation stopped.", stopped:true,
                            status: "complete" as const,
                        }
                        : m
                );

                messagesRef.current = stoppedMessages;
                updateMessages(stoppedMessages);

                activeAiMessageId.current = null;

                return;
            }

           

            const errorMessages = messagesRef.current.map((m) =>
                m.id === activeAiMessageId.current
                    ? {
                        ...m,
                        message: (streamBufferRef.current ? streamBufferRef.current + "\n\n" : "") +
                            (err instanceof Error ? err.message : "Something went wrong while contacting Nexus AI."),
                        status: "error" as const,
                    }
                    : m
            );

            messagesRef.current = errorMessages;
            updateMessages(errorMessages);

        } finally {
            activeAiMessageId.current=null;
            setIsLoading(false);
            abortControllerRef.current = null;
            refreshAllowance();
        }
    }, [files, currentSessionId, isLoading, setInput, scheduleFlush, updateMessages,router]);
    useEffect(() => {
        return () => {
            abortControllerRef.current?.abort();

            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, []);

    return (
        <Layout
            messages={messages}
            input={input}
            files={files}
            isLoading={isLoading}
            onInputChange={setInput}
            onFilesChange={setFiles}
            onSend={sendMessage}
            onStop={stopGeneration}
        />
    );
}