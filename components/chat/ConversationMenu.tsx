"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";

interface ConversationMenuProps {
    open: boolean;
    onClose: () => void;
    onRename: () => void;
    onDelete: () => void;
}

export default function ConversationMenu({
    open,
    onClose,
    onRename,
    onDelete,
}: ConversationMenuProps) {
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;

        function handleClickOutside(event: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                onClose();
            }
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
            document.removeEventListener("keydown", handleEscape);
        };
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    ref={menuRef}
                    initial={{
                        opacity: 0,
                        scale: 0.96,
                        y: 6,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        scale: 0.96,
                        y: 6,
                    }}
                    transition={{
                        duration: 0.16,
                        ease: "easeOut",
                    }}
                    className="
                        absolute
                        right-2
                        top-10
                        z-50
                        w-48
                        overflow-hidden
                        rounded-xl
                        border
                        border-white/10
                        bg-neutral-900
                        shadow-2xl
                        backdrop-blur-xl
                    "
                    role="menu"
                    aria-label="Conversation menu"
                >
                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            onRename();
                            onClose();
                        }}
                        className="
                            flex
                            w-full
                            items-center
                            gap-3
                            px-4
                            py-3
                            text-sm
                            text-neutral-200
                            transition-colors
                            hover:bg-neutral-800
                            focus:bg-neutral-800
                            focus:outline-none
                        "
                    >
                        <Pencil className="h-4 w-4" />
                        Rename
                    </button>

                    <div className="mx-2 h-px bg-white/10" />

                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            onDelete();
                            onClose();
                        }}
                        className="
                            flex
                            w-full
                            items-center
                            gap-3
                            px-4
                            py-3
                            text-sm
                            text-red-400
                            transition-colors
                            hover:bg-red-500/10
                            focus:bg-red-500/10
                            focus:outline-none
                        "
                    >
                        <Trash2 className="h-4 w-4" />
                        Delete
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}