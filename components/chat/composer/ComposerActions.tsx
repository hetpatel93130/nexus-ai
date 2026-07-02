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
        <div className="flex items-end gap-2">
            <AttachmentButton
                disabled={disabled}
                onFilesSelected={onFilesSelected}
            />

            <SendButton
            
                disabled={disabled || !canSend}
                onClick={onSend}
            />
        </div>
    );
}

export default memo(ComposerActions);