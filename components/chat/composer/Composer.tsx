"use client";

import { useCallback, useRef, useState } from "react";

import ComposerInput from "./ComposerInput";
import ComposerActions from "./ComposerActions";
import ComposerAttachments from "./ComposerAttachments";
import ComposerDropZone from "./ComposerDropZone";
import { GlassPanel } from "@/components/ui";

interface ComposerProps {
    value: string;
    onChange: (value: string) => void;
    onSend: () => void;

    loading?: boolean;
    streaming?: boolean;
    onStop?: () => void;
}

export default function Composer({
    value,
    onChange,
    onSend,
    loading = false,
    streaming = false,
    onStop,
}: ComposerProps) {
    const containerRef =
        useRef<HTMLDivElement>(null);

    const [files, setFiles] =
        useState<File[]>([]);

    const [dragging, setDragging] =
        useState(false);

    const disabled =
        loading || streaming;

    const canSend =
        value.trim().length > 0 ||
        files.length > 0;

    const handleFiles = useCallback(
        (selected: File[]) => {
            setFiles((prev) => [
                ...prev,
                ...selected,
            ]);
        },
        []
    );

    const removeFile = useCallback(
        (index: number) => {
            setFiles((prev) =>
                prev.filter(
                    (_, i) => i !== index
                )
            );
        },
        []
    );

    const handleSend = useCallback(() => {
        if (!canSend) return;

        onSend();

        setFiles([]);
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

            if (!dragging) {
                setDragging(true);
            }
        },
        [dragging]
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
            ref={containerRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            glow
            elevated
            className="px-5 py-4"
        ><div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
                <div
                    className="
            absolute
            -left-24
            -top-24
            h-64
            w-64
            rounded-full
         bg-cyan-400/[0.08]
            blur-3xl
            opacity-70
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
           bg-violet-500/[0.06]
            blur-3xl
            opacity-50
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

            <div className="relative z-10 flex items-end gap-4">
                <ComposerInput
                    value={value}
                    disabled={disabled}
                    onChange={onChange}
                    onSend={handleSend}
                    placeholder="Message Nexus AI..."
                />

                <ComposerActions
                    disabled={disabled}
                    canSend={canSend}
                    onSend={handleSend}
                    onFilesSelected={handleFiles}
                />
            </div>

            <div
                className="
        relative
        z-10
        mt-4
        flex
        items-center
        justify-between
        border-t
        border-white/5
        pt-4
    "
            >
                <p className="text-xs text-zinc-500">
                    Nexus AI may produce inaccurate information. Verify important responses.
                </p>

                <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>Enter ↵ Send</span>

                    <span>•</span>

                    <span>Shift + Enter New Line</span>
                </div>
            </div>
        </GlassPanel>
    );
}