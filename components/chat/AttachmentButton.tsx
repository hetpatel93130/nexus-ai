"use client";

import { memo, useRef } from "react";
import { motion } from "framer-motion";
import { Paperclip } from "lucide-react";

interface AttachmentButtonProps {
    onFiles: (files: File[]) => void;
    disabled?: boolean;
}

function AttachmentButton({
    onFiles,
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
            onFiles(files);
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
                className="hidden"
                accept="
image/*,
application/pdf,
text/plain,
text/markdown,
application/msword,
application/vnd.openxmlformats-officedocument.wordprocessingml.document,
text/csv,
application/vnd.ms-excel,
application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
"
                onChange={handleChange}
            />

            <motion.button
                type="button"
                disabled={disabled}
                onClick={handleClick}
                aria-label="Attach files"
                whileHover={
                    disabled
                        ? undefined
                        : {
                            scale: 1.015,
                            y: -1,
                        }
                }
                whileTap={
                    disabled
                        ? undefined
                        : {
                            scale: 0.96,
                        }
                }
                transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 28,
                }}
                className={`
flex
items-center
justify-center

h-12
w-12

sm:h-[48px]
sm:w-[48px]

rounded-2xl

border
backdrop-blur-2xl

transition-[background-color,border-color,color,box-shadow]
duration-200

focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-cyan-400/30
focus-visible:ring-offset-2
focus-visible:ring-offset-[#050914]

${disabled
                        ? `
cursor-not-allowed
opacity-60

border-white/10
bg-gradient-to-br
from-white/[0.06]
to-white/[0.03]
text-zinc-500
`
                        : `
border-white/10
bg-white/[0.04]
text-zinc-300

hover:border-cyan-400/25
hover:bg-white/[0.08]
hover:text-cyan-300
hover:shadow-[0_0_22px_rgba(34,211,238,0.10)]
`
                    }
`}
            >
                <Paperclip
                    size={19}
                    strokeWidth={2.15}
                />
            </motion.button>
        </>
    );
}

export default memo(
    AttachmentButton,
    (prev, next) =>
        prev.disabled === next.disabled &&
        prev.onFiles === next.onFiles
);