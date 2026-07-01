"use client";

import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud } from "lucide-react";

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
                        duration: 0.18,
                    }}
                    className="
                        absolute
                        inset-0
                        z-50
                        flex
                        items-center
                        justify-center
                        rounded-3xl
                        border-2
                        border-dashed
                        border-cyan-400/50
                        bg-cyan-500/10
                        backdrop-blur-xl
                    "
                >
                    <div className="flex flex-col items-center gap-4 text-center">
                        <div className="rounded-full bg-cyan-500/20 p-5 text-cyan-300">
                            <UploadCloud size={34} />
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-white">
                                Drop files to upload
                            </h3>

                            <p className="mt-1 text-sm text-zinc-300">
                                Images, PDFs, Word, Excel, TXT and Markdown files
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default memo(DragDropOverlay);