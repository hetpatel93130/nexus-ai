"use client";

import { memo } from "react";

import AttachmentButton from "../AttachmentButton";
import SendButton from "../SendButton";

interface ComposerActionsProps {
    disabled?: boolean;
    loading?: boolean;
    canSend: boolean;
    onSend: () => void;
    onStop?: () => void;
    onFilesSelected: (files: File[]) => void;
}

function ComposerActions({
    disabled = false,
    loading = false,
    canSend,
    onSend,
    onStop,
    onFilesSelected,
}: ComposerActionsProps) {
    return (
        <div
            role="group"
            aria-label="Composer actions"
            aria-disabled={disabled}
            className="
    flex

    shrink-0

    items-center

    self-end

    gap-2.5

    sm:gap-3

    lg:gap-3.5

    [transform:translateZ(0)]
"
        >
            <AttachmentButton
                disabled={disabled}
                onFiles={onFilesSelected}
            />

            {loading ? (
                <button
                    type="button"
                    onClick={onStop}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-600"
                >
                    ■
                </button>
            ) : (
                <SendButton
                    disabled={disabled || !canSend}
                    hasValue={canSend}
                    onClick={onSend}
                />
            )}
        </div>
    );
}

export default memo(
    ComposerActions,
    (prev, next) =>
        prev.disabled === next.disabled &&
        prev.loading === next.loading &&
        prev.canSend === next.canSend &&
        prev.onSend === next.onSend &&
        prev.onStop === next.onStop &&
        prev.onFilesSelected === next.onFilesSelected
);