"use client";

import {
    useCallback,
    useEffect,
} from "react";

interface UseClipboardFilesOptions {
    disabled?: boolean;
    onFiles: (files: File[]) => void;
}

export function useClipboardFiles({
    disabled = false,
    onFiles,
}: UseClipboardFilesOptions) {

    const handlePaste = useCallback(
        (event: ClipboardEvent) => {

            if (disabled) {
                return;
            }

            const clipboard =
                event.clipboardData;

            if (!clipboard) {
                return;
            }

            const files: File[] = [];

            for (const item of clipboard.items) {

                if (item.kind !== "file") {
                    continue;
                }

                const file = item.getAsFile();

                if (!file) {
                    continue;
                }

                files.push(file);
            }

            if (files.length === 0) {
                return;
            }

            event.preventDefault();

            onFiles(files);

        },
        [disabled, onFiles]
    );

    useEffect(() => {

        window.addEventListener(
            "paste",
            handlePaste
        );

        return () => {
            window.removeEventListener(
                "paste",
                handlePaste
            );
        };

    }, [handlePaste]);
}