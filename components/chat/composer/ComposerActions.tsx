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
            className="
        flex

        shrink-0

        items-end

        gap-2 lg:gap-3
        sm:gap-2.5

        self-end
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
        prev.canSend === next.canSend
);