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
        <AnimatePresence mode="wait">
            {visible && (
                <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{
                        opacity: 0,
                        scale: 0.985,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                    }}
                    exit={{
                        opacity: 0,
                        scale: 0.985,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 24,
                    }}
                    className="
                        absolute
                        inset-0
                        z-50

                        overflow-hidden

                        rounded-[30px]

                        border
                        border-cyan-400/25

                        bg-gradient-to-br
                        from-cyan-500/12
                        via-[#04070F]/80
                        to-violet-500/12

                        backdrop-blur-3xl

                        [transform:translateZ(0)]
                        [backface-visibility:hidden]
                    "
                >
                    {/* Aurora */}

                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-[80px]" />

                        <div className="absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-violet-500/10 blur-[90px]" />
                    </div>

                    {/* Border */}

                    <motion.div
                        animate={{
                            opacity: [0.35, 0.85, 0.35],
                        }}
                        transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="
                            absolute
                            inset-3

                            rounded-[24px]

                            border-2
                            border-dashed
                            border-cyan-300/40
                        "
                    />

                    <div
                        className="
                            relative

                            flex
                            h-full
                            flex-col
                            items-center
                            justify-center

                            px-8

                            text-center
                        "
                    >
                        {/* Upload */}

                        <motion.div
                            animate={{
                                y: [0, -5, 0],
                                scale: [1, 1.03, 1],
                            }}
                            transition={{
                                duration: 2.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="
                                mb-7

                                flex
                                h-20
                                w-20

                                items-center
                                justify-center

                                rounded-[28px]

                                border
                                border-cyan-300/20

                                bg-cyan-500/10

                                shadow-[0_0_45px_rgba(34,211,238,0.14)]

                                backdrop-blur-xl
                            "
                        >
                            <UploadCloud
                                className="h-10 w-10 text-cyan-300"
                                strokeWidth={2}
                            />
                        </motion.div>

                        {/* Badge */}

                        <div
                            className="
                                flex
                                items-center
                                gap-2

                                rounded-full

                                border
                                border-cyan-400/20

                                bg-cyan-500/10

                                px-4
                                py-1.5

                                text-[11px]
                                font-semibold
                                uppercase

                                tracking-[0.28em]

                                text-cyan-300
                            "
                        >
                            <Sparkles className="h-3.5 w-3.5" />

                            Nexus Multimodal
                        </div>

                        {/* Title */}

                        <h2
                            className="
                                mt-6

                                text-[30px]

                                font-semibold

                                tracking-tight

                                text-white
                            "
                        >
                            Drop files to chat
                        </h2>

                        {/* Subtitle */}

                        <p
                            className="
                                mt-4

                                max-w-lg

                                text-[15px]

                                leading-7

                                text-white/65
                            "
                        >
                            Nexus automatically understands your files and
                            routes them to the best AI model for vision,
                            documents, OCR, spreadsheets, reasoning and more.
                        </p>

                        {/* Chips */}

                        <div
                            className="
                                mt-9

                                flex
                                flex-wrap
                                justify-center

                                gap-3
                            "
                        >
                            <Chip
                                icon={<FileImage className="h-4 w-4" />}
                                label="Images"
                            />

                            <Chip
                                icon={<FileText className="h-4 w-4" />}
                                label="PDF · DOCX · TXT · MD"
                            />

                            <Chip
                                icon={<FileSpreadsheet className="h-4 w-4" />}
                                label="CSV · Excel"
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

interface ChipProps {
    icon: React.ReactNode;
    label: string;
}

function Chip({
    icon,
    label,
}: ChipProps) {
    return (
        <div
            className="
                flex
                items-center
                gap-2

                rounded-2xl

                border
                border-white/8

                bg-white/[0.05]

                px-4
                py-2.5

                text-sm

                text-white/80

                backdrop-blur-lg
            "
        >
            <span className="text-cyan-300">
                {icon}
            </span>

            {label}
        </div>
    );
}

export default memo(
    DragDropOverlay,
    (prev, next) =>
        prev.visible === next.visible
);