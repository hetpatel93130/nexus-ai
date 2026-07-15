"use client";

import { memo } from "react";

import DragDropOverlay from "../DragDropOverlay";

interface ComposerDropZoneProps {
    visible: boolean;
}

function ComposerDropZone({
    visible,
}: ComposerDropZoneProps) {
    return (
        <DragDropOverlay
            visible={visible}
        />
    );
}

export default memo(
    ComposerDropZone,
    (prev, next) =>
        prev.visible === next.visible
);