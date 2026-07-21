"use client";

import { useCallback, useRef, useState } from "react";
import { generateId } from "@/lib/utils/generateId";
import ComposerInput from "./ComposerInput";
import ComposerActions from "./ComposerActions";
import ComposerAttachments from "./ComposerAttachments";
import ComposerDropZone from "./ComposerDropZone";
import { GlassPanel } from "@/components/ui";
import type { ChatAttachment } from "@/types/chat";
interface ComposerProps {
    value: string;

    files: ChatAttachment[];

    onChange: (value: string) => void;

    onFilesChange: (
        files: ChatAttachment[]
    ) => void;

    onSend: () => void;

    loading?: boolean;

    streaming?: boolean;

    onStop?: () => void;
}

export default function Composer({
    value,
    files,
    onChange,
    onFilesChange,
    onSend,
    loading = false,
    streaming = false,
    onStop,
}: ComposerProps) {
    const containerRef =
        useRef<HTMLDivElement>(null);



    const [dragging, setDragging] =
        useState(false);

    const disabled =
        loading || streaming;

    const canSend =
        value.trim().length > 0 ||
        files.length > 0;

    const MAX_FILES = 10;
    const MAX_SIZE = 25 * 1024 * 1024;

    const SUPPORTED_TYPES = [
        "image/",
        "application/pdf",
        "text/",
        "application/vnd.openxmlformats",
        "application/msword",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    const handleFiles = useCallback(
        (selected: File[]) => {
            const valid = selected
                .filter((file) => {
                    const supported = SUPPORTED_TYPES.some(
                        (type) =>
                            file.type.startsWith(type) ||
                            file.type.includes(type)
                    );

                    return (
                        supported &&
                        file.size <= MAX_SIZE
                    );
                })
                .map((file) => ({
                    id: generateId(),
                    name: file.name,
                    type: file.type,
                    size: file.size,
                    url: URL.createObjectURL(file),
                    file,
                }));

            onFilesChange(
                [...files, ...valid].slice(
                    0,
                    MAX_FILES
                )
            );
        },
        [files, onFilesChange]
    );
    const removeFile = useCallback(
        (index: number) => {
            onFilesChange(
                files.filter((_, i) => i !== index)
            );
        },
        [files, onFilesChange]
    );



    const handleSend = useCallback(() => {
        if (!canSend) return;

        onSend();
    }, [
        canSend,
        onSend,
    ]);

    const handleDragOver = useCallback(
        (
            e: React.DragEvent<HTMLDivElement>
        ) => {
            e.preventDefault();
            e.stopPropagation();

            if (disabled) return;

            if (!dragging) {
                setDragging(true);
            }
        },
        [dragging, disabled]
    );

    const handleDragLeave = useCallback(
        (
            e: React.DragEvent<HTMLDivElement>
        ) => {
            e.preventDefault();
            e.stopPropagation();

            const related =
                e.relatedTarget as Node | null;

            if (
                related &&
                containerRef.current?.contains(
                    related
                )
            ) {
                return;
            }

            setDragging(false);
        },
        []
    );

    const handleDrop = useCallback(
        (
            e: React.DragEvent<HTMLDivElement>
        ) => {
            e.preventDefault();
            e.stopPropagation();

            setDragging(false);

            const dropped =
                Array.from(
                    e.dataTransfer.files
                );

            if (dropped.length) {
                handleFiles(dropped);
            }
        },
        [handleFiles]
    );

    return (
        <GlassPanel
            style={{
                willChange: "transform",
            }}
            ref={containerRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            glow
            elevated
            className="
group

rounded-[32px]

border
border-white/10

bg-white/[0.032]

px-5
py-5

sm:px-6
sm:py-6

backdrop-blur-3xl

shadow-[0_10px_45px_rgba(0,0,0,0.22)]

transition-[border-color,box-shadow,transform]
duration-300

focus-within:border-cyan-300/30
focus-within:shadow-[0_0_70px_rgba(34,211,238,0.16)]
"
        ><div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
                <div
                    className="
            absolute
            -left-24
            -top-24
            h-64
            w-64
            rounded-full
       bg-cyan-400/[0.06]
            blur-3xl
            opacity-55
            transition-opacity
            duration-500
            group-focus-within:opacity-100
        "
                />

                <div
                    className="
            absolute
            -right-24
            bottom-0
            h-56
            w-56
            rounded-full
      bg-violet-500/[0.045]
            blur-3xl
            opacity-35
            transition-opacity
            duration-500
            group-focus-within:opacity-100
        "
                />
            </div>
            <ComposerDropZone
                visible={dragging}
            />

            <div className="relative z-10">
                <ComposerAttachments
                    files={files}
                    onRemove={removeFile}
                />
            </div>
            {files.length > 0 && (
                <div className="relative z-10 mb-3 flex justify-end">
                    <div className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
                        ✨ Nexus will intelligently route your attachments
                    </div>
                </div>
            )}

            <div className="relative z-10 flex items-end gap-3 sm:gap-4">
                <ComposerInput
                    value={value}
                    disabled={disabled}
                    onChange={onChange}
                    onSend={handleSend}
                    placeholder="Ask Nexus anything..."
                />

                <ComposerActions
                    disabled={disabled}
                    canSend={canSend}
                    loading={loading}
                    onSend={handleSend}
                    onStop={onStop}
                    onFilesSelected={handleFiles}
                />
            </div>

            <div
                className="
relative
z-10

mt-4

border-t
border-white/5

pt-4
"
            >
                <p className="text-center text-[11px] leading-5 text-zinc-500">
                    Nexus AI may produce inaccurate information. Verify important responses.
                </p>

                <div
                    className="
hidden

md:flex

mt-3

items-center
justify-end

gap-2

text-[11px]

text-zinc-500
"
                >
                    <span>Enter ↵ Send</span>

                    <span>•</span>

                    <span>Shift + Enter New Line</span>
                </div>
            </div>
        </GlassPanel>
    );
}