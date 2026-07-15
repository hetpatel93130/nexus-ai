"use client";

import { memo } from "react";
import {
    File,
    FileImage,
    FileSpreadsheet,
    FileText,
    X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { ChatAttachment } from "@/types/chat";


interface AttachmentPreviewProps {
    files: ChatAttachment[];
    onRemove: (index: number) => void;
}

function getIcon(file: ChatAttachment) {

    if (file.type.startsWith("image/")) {
        return FileImage;
    }

    if (
        file.type.includes("sheet") ||
        file.name.endsWith(".csv") ||
        file.name.endsWith(".xls") ||
        file.name.endsWith(".xlsx")
    ) {
        return FileSpreadsheet;
    }

    if (
        file.type.includes("pdf") ||
        file.type.includes("text") ||
        file.name.endsWith(".doc") ||
        file.name.endsWith(".docx") ||
        file.name.endsWith(".md")
    ) {
        return FileText;
    }

    return File;
}

function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
        return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function AttachmentPreview({
    files,
    onRemove,
}: AttachmentPreviewProps) {
    if (files.length === 0) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{
                    opacity: 0,
                    y: 12,
                    scale: 0.98,
                }}

                animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                }}

                exit={{
                    opacity: 0,
                    y: 12,
                    scale: 0.98,
                }}
                transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                }}
                className="
mb-2.5

flex
gap-3

overflow-x-auto

touch-pan-x
overscroll-x-contain
overflow-y-hidden

pb-1

scrollbar-none

[scrollbar-gutter:stable]

[transform:translateZ(0)]

snap-x
snap-mandatory

[-webkit-overflow-scrolling:touch]
"
            >
                {files.map((file, index) => {
                    const Icon = getIcon(file);

                    return (
                        <motion.div
                            key={`${file.name}-${index}`}
                            layout
                            initial={{
                                opacity: 0,
                                scale: 0.9,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.9,
                            }}
                            className="
                                flex
    min-w-[210px]

sm:min-w-[220px]

max-w-[280px]

snap-start

shrink-0
                                items-center
                                gap-3
                               rounded-[24px]
                                border
                                border-white/10
                             bg-gradient-to-br
from-white/[0.07]
to-white/[0.025]
                                px-3.5
py-2.5

sm:px-3
sm:py-2
                               backdrop-blur-2xl
                            "
                        >
                            <div className="h-12
w-12
shrink-0

rounded-[18px]

border
border-cyan-400/15

bg-cyan-500/10

flex
shadow-[0_8px_30px_rgba(0,0,0,0.18)]

transition-all
duration-250
items-center
justify-center text-cyan-300">
                                <Icon size={18} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-[13px]
sm:text-sm font-medium text-white">
                                    {file.name}
                                </p>

                                <p className="text-[11px] text-zinc-400">
                                    {formatSize(file.size)}
                                </p>
                            </div>

                            <button
                                aria-label={`Remove ${file.name}`}
                                type="button"
                                onClick={() => onRemove(index)}
                                className="
                                    rounded-xl
                                    h-9
w-9

flex
items-center
justify-center
                                    text-zinc-400
                                    transition-colors
duration-200
                                   hover:bg-red-500/10
hover:text-red-300
active:scale-95
                                "
                            >
                                <X size={15} />
                            </button>
                        </motion.div>
                    );
                })}
            </motion.div>
        </AnimatePresence>
    );
}

export default memo(AttachmentPreview);