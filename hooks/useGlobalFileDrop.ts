"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

interface UseGlobalFileDropOptions {
    disabled?: boolean;

    onFiles: (
        files: File[]
    ) => void;

    onText?: (
        text: string
    ) => void;
}

export function useGlobalFileDrop({
    disabled = false,
    onFiles,
    onText,
}: UseGlobalFileDropOptions) {
    const [isDragging, setIsDragging] =
        useState(false);

    const dragDepth = useRef(0);

    const reset = useCallback(() => {
        dragDepth.current = 0;
        setIsDragging(false);
    }, []);

    useEffect(() => {
        if (disabled) {
            reset();
            return;
        }

        const hasFiles = (e: DragEvent) =>
            Array.from(
                e.dataTransfer?.types ?? []
            ).includes("Files");

        const onDragEnter = (
            e: DragEvent
        ) => {
            if (!hasFiles(e)) return;

            e.preventDefault();
            e.stopPropagation();

            dragDepth.current++;

            setIsDragging(true);
        };

        const onDragOver = (
            e: DragEvent
        ) => {
            if (!hasFiles(e)) return;

            e.preventDefault();
            e.stopPropagation();

            if (e.dataTransfer) {
                e.dataTransfer.dropEffect =
                    "copy";
            }

            if (!isDragging) {
                setIsDragging(true);
            }
        };

        const onDragLeave = (
            e: DragEvent
        ) => {
            if (!hasFiles(e)) return;

            e.preventDefault();
            e.stopPropagation();

            dragDepth.current--;

            if (
                dragDepth.current <= 0
            ) {
                reset();
            }
        };

        const onDrop = async (
            e: DragEvent
        ) => {
            e.preventDefault();
            e.stopPropagation();

            reset();

            const transfer =
                e.dataTransfer;

            if (!transfer) {
                return;
            }

            const files =
                Array.from(transfer.files);

            // ----------------------------
            // Real files
            // ----------------------------

            const supportedFiles =
                files.filter(
                    (file) =>
                        !file.name
                            .toLowerCase()
                            .endsWith(".webloc")
                );

            if (supportedFiles.length > 0) {
                onFiles(supportedFiles);
                return;
            }

            // ----------------------------
            // Browser URL
            // ----------------------------

            const uri =
                transfer.getData(
                    "text/uri-list"
                );

            if (uri.trim()) {
                onText?.(uri.trim());
                return;
            }

            // ----------------------------
            // Plain text
            // ----------------------------

            const text =
                transfer.getData(
                    "text/plain"
                );

            if (text.trim()) {
                onText?.(text.trim());
                return;
            }

            // ----------------------------
            // HTML
            // ----------------------------

            const html =
                transfer.getData(
                    "text/html"
                );

            if (html.trim()) {

                const parser =
                    new DOMParser();

                const doc =
                    parser.parseFromString(
                        html,
                        "text/html"
                    );

                const extracted =
                    doc.body.innerText;

                if (extracted.trim()) {
                    onText?.(
                        extracted.trim()
                    );
                }
            }
        };

        const onWindowBlur = () => {
            reset();
        };

        const onVisibility = () => {
            if (
                document.visibilityState !==
                "visible"
            ) {
                reset();
            }
        };

        const onKeyDown = (
            e: KeyboardEvent
        ) => {
            if (e.key === "Escape") {
                reset();
            }
        };

        window.addEventListener(
            "dragenter",
            onDragEnter,
            true
        );

        window.addEventListener(
            "dragover",
            onDragOver,
            true
        );

        window.addEventListener(
            "dragleave",
            onDragLeave,
            true
        );

        window.addEventListener(
            "drop",
            onDrop,
            true
        );

        window.addEventListener(
            "dragend",
            reset,
            true
        );

        window.addEventListener(
            "blur",
            onWindowBlur
        );

        window.addEventListener(
            "keydown",
            onKeyDown
        );

        document.addEventListener(
            "visibilitychange",
            onVisibility
        );

        return () => {
            window.removeEventListener(
                "dragenter",
                onDragEnter,
                true
            );

            window.removeEventListener(
                "dragover",
                onDragOver,
                true
            );

            window.removeEventListener(
                "dragleave",
                onDragLeave,
                true
            );

            window.removeEventListener(
                "drop",
                onDrop,
                true
            );

            window.removeEventListener(
                "dragend",
                reset,
                true
            );

            window.removeEventListener(
                "blur",
                onWindowBlur
            );

            window.removeEventListener(
                "keydown",
                onKeyDown
            );

            document.removeEventListener(
                "visibilitychange",
                onVisibility
            );
        };
    }, [
        disabled,
        isDragging,
        onFiles,
        reset,
    ]);

    return {
        isDragging,
    };
}