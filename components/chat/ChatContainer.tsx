"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { locationService } from "@/lib/services/LocationService";
import Layout from "./layout/Layout";
import { examples } from "@/components/spectrum/examples";
import type { Message, ChatAttachment } from "@/types/chat";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";
import { refreshAllowance } from "@/hooks/useAllowance";
import { useRouter } from "next/navigation";


export default function ChatContainer() {
    const { messages, updateMessages } = useChatSessionContext();
    const router=useRouter();

    const messagesRef = useRef<Message[]>([]);
    const activeAiMessageId = useRef<number | null>(null);

    const abortControllerRef = useRef<AbortController | null>(null);
    const streamBufferRef = useRef("");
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

        animationFrameRef.current = requestAnimationFrame(flushStream);
    }, [flushStream]);

    const isMapsRequest = useCallback((message: string) => {
        const lower = message.toLowerCase();
        return /\b(near\s+me|nearby|nearest|directions?|route|navigate|restaurant|restaurants|cafe|cafes|coffee|hotel|hotels|hospital|hospitals|atm|airport|railway|train\s+station|petrol\s+pump|gas\s+station|mall|museum|park)\b/i.test(lower);
    }, []);

    // ================= SEND MESSAGE =================
    const sendMessage = useCallback(async () => {


        const content = inputRef.current.trim();

        if (!content || isLoading) return;
        const lower = content.toLowerCase();
        let location:
            | { latitude: number; longitude: number }
            | undefined;

        if (isMapsRequest(content)) {
            try {
                location =
                    await locationService.getCurrentLocation();
            } catch (error) {
              
            }
        }

        const generationRequest =
            /\b(create|generate|make|design|draw|render|illustrate)\b/.test(lower) &&
            /\b(video|animation|movie|pdf|document|presentation|ppt|powerpoint|spreadsheet|excel|word)\b/.test(lower);


        streamBufferRef.current = "";

        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
            animationFrameRef.current = null;
        }

        const userMessage: Message = {
            id: Date.now(),
            sender: "user",
            message: content,
            attachments: files,
            status: "complete",
        };

        const aiId = Date.now() + 1;
        activeAiMessageId.current = aiId;

        const thinkingMessage: Message = {
            id: aiId,
            sender: "ai",
            message: "",
            status: "thinking",
        };


        const updatedMessages = [
            ...messagesRef.current,
            userMessage,
            thinkingMessage,
        ];


        messagesRef.current = updatedMessages;
        updateMessages(updatedMessages);

        setInput("");
        setFiles([]);
        setIsLoading(true);
        if (generationRequest) {

            const comingSoonMessage = `Nexus Alpha 2.0 focuses on intelligent understanding rather than content generation.

I can analyze images, documents, PDFs, screenshots, diagrams, and other uploaded content, answer questions about them, extract information, summarize, compare, and help you work with them.

Video and document generation are not available yet.`;
            const finalMessages = messagesRef.current.map((m) =>
                m.id === activeAiMessageId.current
                    ? {
                        ...m,
                        message: comingSoonMessage,
                        status: "complete" as const,
                    }
                    : m
            );

            messagesRef.current = finalMessages;
            updateMessages(finalMessages);

            setIsLoading(false);

            return;
        }

        try {
            abortControllerRef.current = new AbortController();

            let response: Response;
            

            

            for (const file of files) {
                
            }

            const hasAttachments = files.length > 0;

            if (!hasAttachments) {
                const payload = updatedMessages.map((m) => ({
                    role: m.sender === "user" ? "user" : "assistant",
                    content: m.message,
                }));

               

                response = await fetch("/api/chat", {
                    method: "POST",
                    signal: abortControllerRef.current.signal,
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        messages: payload,
                        location,
                    }),
                });

                if (!response.ok) {
                    if(response.status===402&&response.headers.get("X-Nexus-Error")==="upgrade_required")router.push("/pro");
                    const text = await response.text();
                    throw new Error(text);
                }

            } else {

                const formData = new FormData();
                formData.append(
                        "messages",
                        JSON.stringify(
                            updatedMessages.map((m) => ({
                                role:
                                    m.sender === "user"
                                        ? "user"
                                        : "assistant",
                                content: m.message,
                            }))
                        )
                    );
                if (location) formData.append("location", JSON.stringify(location));

                for (const attachment of files) {
                    formData.append(
                        "files",
                        attachment.file,
                        attachment.file.name
                    );
                }

                for (const [key, value] of formData.entries()) {
                    
                }

                response = await fetch("/api/chat", {
                    method: "POST",
                    signal: abortControllerRef.current.signal,
                    body: formData,
                });

                if (!response.ok) {
                    if(response.status===402&&response.headers.get("X-Nexus-Error")==="upgrade_required")router.push("/pro");
                    const text = await response.text();
                    throw new Error(text);
                }
            }


            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            let aiText = "";
            streamBufferRef.current = "";

            let pending = "";
            let terminal = false;
            while (true) {
                const { value, done } = await reader!.read();
                if (done) break;
                pending += decoder.decode(value, { stream: true });
                const lines = pending.split("\n");
                pending = lines.pop() ?? "";

                for (const line of lines) {
                    
                    if (!line.trim()) continue;
                    const event = JSON.parse(line);
                    if (event.type === "error") throw new Error(event.data);
                    if (event.type === "done") terminal = true;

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

                                    routing: {
                                        provider: routing.provider,
                                        model: routing.model,
                                        apiModel: routing.apiModel,
                                        score: routing.score ?? 0,
                                        latency: routing.latency,
                                        fallback: routing.fallback ?? false,

                                        sources: routing.sources,
                                        maps: routing.maps,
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

            streamBufferRef.current = aiText;

            flushStream();

            // ================= FINAL UPDATE =================
            const finalMessages = messagesRef.current.map((m) =>
                m.id === activeAiMessageId.current
                    ? {
                        ...m,
                        message: aiText,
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
                            message: streamBufferRef.current,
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
            setIsLoading(false);
            abortControllerRef.current = null;
            refreshAllowance();
        }
    }, [input, isLoading, scheduleFlush, updateMessages,router]);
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