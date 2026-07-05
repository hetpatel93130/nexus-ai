"use client";

import { memo } from "react";

import AttachmentPreview from "../AttachmentPreview";

import type { ChatAttachment } from "@/types/chat";

interface ComposerAttachmentsProps {
    files: ChatAttachment[];
    onRemove: (index: number) => void;
}

function ComposerAttachments({
    files,
    onRemove,
}: ComposerAttachmentsProps) {
    if (files.length === 0) {
        return null;
    }

    return (
        <AttachmentPreview
            files={files}
            onRemove={onRemove}
        />
    );
}

export default memo(ComposerAttachments);