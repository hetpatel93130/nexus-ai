"use client";

import { useCallback, useRef, useState } from "react";

import AutoResizeTextarea from "./AutoResizeTextarea";
import AttachmentButton from "./AttachmentButton";
import AttachmentPreview from "./AttachmentPreview";
import SendButton from "./SendButton";

interface ChatInputProps {
    onSend: (message: string, files?: File[]) => void;
    loading?: boolean;
    streaming?: boolean;
    onStop?: () => void;
}

export default function ChatInput({
    onSend,
    loading = false,
    streaming = false,
    onStop,
}: ChatInputProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const [message, setMessage] = useState("");
    const [files, setFiles] = useState<File[]>([]);
    const [dragging, setDragging] = useState(false);

    const clear = useCallback(() => {
        setMessage("");
        setFiles([]);
        textareaRef.current?.focus();
    }, []);

    const handleSend = useCallback(() => {
        if (!message.trim() && files.length === 0) return;

        onSend(message.trim(), files);
        clear();
    }, [message, files, onSend, clear]);

    const handleFiles = useCallback((selected: File[]) => {
        setFiles((prev) => [...prev, ...selected]);
    }, []);

    const removeFile = useCallback((index: number) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    }, []);

    const disabled = loading || streaming;
    const canSend = message.trim().length > 0 || files.length > 0;

    return (
        <div
            className="
                relative w-full
                rounded-3xl
                border border-white/10
                bg-white/5
                backdrop-blur-2xl
                shadow-[0_10px_40px_rgba(0,0,0,0.25)]
                focus-within:border-cyan-400/30
                focus-within:shadow-[0_0_40px_rgba(34,211,238,0.15)]
                transition-all
            "
        >
            {/* INPUT */}
            <div className="px-4 pt-4">
                <AutoResizeTextarea
                    ref={textareaRef}
                    value={message}
                    onChange={setMessage}
                    placeholder="Message Nexus..."
                    disabled={disabled}
                    className="w-full bg-transparent text-[15px] text-white placeholder:text-white/40 outline-none resize-none"
                />
            </div>

            {/* FILE PREVIEW */}
            {files.length > 0 && (
                <div className="px-4 pt-3">
                    <AttachmentPreview
                        files={files}
                        onRemove={removeFile}
                    />
                </div>
            )}

            {/* ACTION BAR */}
            <div className="flex items-center justify-between px-3 py-3">

                {/* LEFT */}
                <AttachmentButton
                    onFiles={handleFiles}
                    disabled={disabled}
                />

                {/* RIGHT */}
                <div className="flex items-center gap-2">

                    {streaming && onStop && (
                        <button
                            onClick={onStop}
                            className="text-xs text-white/60 hover:text-white"
                        >
                            Stop
                        </button>
                    )}

                    <SendButton
                        onClick={handleSend}
                        disabled={!canSend || disabled}
                    />
                </div>

            </div>
        </div>
    );
}