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
            aria-live="polite"
            className="
    relative

    [transform:translateZ(0)]

    [backface-visibility:hidden]

    mb-4
sm:mb-5

        w-full

        overflow-hidden

        rounded-[26px]

        touch-pan-x

overscroll-contain

[-webkit-overflow-scrolling:touch]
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
        prev.files === next.files &&
        prev.onRemove === next.onRemove
);