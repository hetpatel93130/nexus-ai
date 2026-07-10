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
                        y: 10,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        y: 10,
                    }}
                    className="mb-3 flex flex-wrap gap-3"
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
                                max-w-[240px]
                                items-center
                                gap-3
                                rounded-2xl
                                border
                                border-white/10
                                bg-white/5
                                px-3
                                py-2
                                backdrop-blur-xl
                            "
                            >
                                <div className="rounded-xl bg-cyan-500/15 p-2 text-cyan-300">
                                    <Icon size={18} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-white">
                                        {file.name}
                                    </p>

                                    <p className="text-xs text-zinc-400">
                                        {formatSize(file.size)}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => onRemove(index)}
                                    className="
                                    rounded-lg
                                    p-1.5
                                    text-zinc-400
                                    transition
                                    hover:bg-red-500/10
                                    hover:text-red-400
                                "
                                >
                                    <X size={16} />
                                </button>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </AnimatePresence>
        );
    }

    export default memo(AttachmentPreview);