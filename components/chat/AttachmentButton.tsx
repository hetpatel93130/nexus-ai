"use client";

import { memo, useRef } from "react";
import { motion } from "framer-motion";
import { Paperclip } from "lucide-react";

interface AttachmentButtonProps {
    onFilesSelected: (files: File[]) => void;
    disabled?: boolean;
}

function AttachmentButton({
    onFilesSelected,
    disabled = false,
}: AttachmentButtonProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        if (!disabled) {
            inputRef.current?.click();
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const files = Array.from(e.target.files ?? []);

        if (files.length > 0) {
            onFilesSelected(files);
        }

        // Allow selecting the same file again
        e.target.value = "";
    };

    return (
        <>
            <input
                ref={inputRef}
                type="file"
                multiple
                hidden
                accept="
                    image/*,
                    application/pdf,
                    .doc,
                    .docx,
                    .txt,
                    .md,
                    .csv,
                    .xls,
                    .xlsx
                "
                onChange={handleChange}
            />

            <motion.button
                whileHover={{
                    scale: disabled ? 1 : 1.05,
                }}
                whileTap={{ scale: 0.94 }}
                type="button"
                disabled={disabled}
                onClick={handleClick}
                className={`
                    flex
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    backdrop-blur-xl
                    transition-all
                    duration-200
                    ${disabled
                        ? "cursor-not-allowed border-white/10 bg-white/5 text-zinc-500"
                        : "border-white/10 bg-white/5 text-zinc-300 hover:border-cyan-400/30 hover:bg-white/10 hover:text-cyan-300"
                    }
                `}
                aria-label="Attach files"
            >
                <Paperclip size={18} />
            </motion.button>
        </>
    );
}

export default memo(AttachmentButton);