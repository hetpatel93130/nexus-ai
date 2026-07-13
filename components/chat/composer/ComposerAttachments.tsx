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
        <div
            role="list"
            aria-label="Attached files"
            className="
        relative

        mb-3
        sm:mb-4

        w-full

        overflow-hidden

        rounded-2xl

        touch-pan-x
    "
        >
            <AttachmentPreview
                files={files}
                onRemove={onRemove}
            />
        </div>
    );
}

export default memo(
    ComposerAttachments,
    (prev, next) =>
        prev.files === next.files
);