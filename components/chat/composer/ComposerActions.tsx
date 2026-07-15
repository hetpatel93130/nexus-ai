"use client";

import { memo } from "react";

import AttachmentButton from "../AttachmentButton";
import SendButton from "../SendButton";

interface ComposerActionsProps {
    disabled?: boolean;
    canSend: boolean;
    onSend: () => void;
    onFilesSelected: (files: File[]) => void;
}

function ComposerActions({
    disabled = false,
    canSend,
    onSend,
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

            <SendButton
                disabled={disabled || !canSend}
                hasValue={canSend}
                onClick={onSend}
            />
        </div>
    );
}

export default memo(
    ComposerActions,
    (prev, next) =>
        prev.disabled === next.disabled &&
        prev.canSend === next.canSend &&
        prev.onSend === next.onSend &&
        prev.onFilesSelected === next.onFilesSelected
);