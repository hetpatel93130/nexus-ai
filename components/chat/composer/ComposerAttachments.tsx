"use client";

import { memo } from "react";

import AttachmentPreview from "../AttachmentPreview";

interface ComposerAttachmentsProps {
    files: File[];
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