"use client";

import { useCallback, useRef, useState } from "react";

import ComposerInput from "./ComposerInput";
import ComposerActions from "./ComposerActions";
import ComposerAttachments from "./ComposerAttachments";
import ComposerDropZone from "./ComposerDropZone";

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
        <div
            ref={containerRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className="
                relative
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-2xl
                p-4
                transition-all
                duration-300
                focus-within:border-cyan-400/40
                focus-within:shadow-[0_0_40px_rgba(34,211,238,0.15)]
            "
        >
            <ComposerDropZone
                visible={dragging}
            />

            <ComposerAttachments
                files={files}
                onRemove={removeFile}
            />

            <div className="flex items-end gap-4">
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

            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <p className="text-xs text-zinc-500">
                    Nexus AI may produce inaccurate information. Verify important responses.
                </p>

                <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>Enter ↵ Send</span>

                    <span>•</span>

                    <span>Shift + Enter New Line</span>
                </div>
            </div>
        </div>
    );
}