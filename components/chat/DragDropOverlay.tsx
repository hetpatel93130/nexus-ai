"use client";

import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    FileImage,
    FileSpreadsheet,
    FileText,
    Sparkles,
    UploadCloud,
} from "lucide-react";

interface DragDropOverlayProps {
    visible: boolean;
}

function DragDropOverlay({
    visible,
}: DragDropOverlayProps) {
    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0.96,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                    }}
                    exit={{
                        opacity: 0,
                        scale: 0.96,
                    }}
                    transition={{
                        duration: 0.22,
                    }}
                    className="absolute inset-0 z-50 overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/15 via-slate-950/70 to-violet-500/15 backdrop-blur-3xl"
                >
                    <motion.div
                        className="absolute inset-0 rounded-3xl border-2 border-dashed border-cyan-400/40"
                        animate={{
                            opacity: [0.4, 1, 0.4],
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 1.8,
                        }}
                    />

                    <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">

                        <motion.div
                            animate={{
                                y: [0, -6, 0],
                                scale: [1, 1.05, 1],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2,
                            }}
                            className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.25)]"
                        >
                            <UploadCloud className="h-10 w-10" />
                        </motion.div>

                        <div className="flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                            <Sparkles className="h-3.5 w-3.5" />
                            Nexus Multimodal
                        </div>

                        <h2 className="mt-5 text-2xl font-semibold text-white">
                            Drop files to chat with Nexus
                        </h2>

                        <p className="mt-3 max-w-md text-sm leading-7 text-white/65">
                            Nexus automatically detects file types and routes
                            them to the best AI model for vision, OCR,
                            document analysis or reasoning.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">

                            <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-sm text-white/80">
                                <FileImage className="h-4 w-4 text-cyan-300" />
                                Images
                            </div>

                            <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-sm text-white/80">
                                <FileText className="h-4 w-4 text-cyan-300" />
                                PDF · DOCX · TXT · MD
                            </div>

                            <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-sm text-white/80">
                                <FileSpreadsheet className="h-4 w-4 text-cyan-300" />
                                CSV · Excel
                            </div>

                        </div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default memo(DragDropOverlay);