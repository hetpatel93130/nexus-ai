"use client";

import { memo, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";

import { cn } from "@/lib/cn";
import { useFloatingMenu } from "@/hooks/useFloatingMenu";

export interface PremiumConversationMenuProps {
    anchorRef: React.RefObject<HTMLElement | null>;

    open: boolean;

    onClose: () => void;

    onRename?: () => void;

    onDelete?: () => void;

    className?: string;
}

function PremiumConversationMenu({
    anchorRef,
    open,
    onClose,
    onRename,
    onDelete,
    className,
}: PremiumConversationMenuProps) {
    const menuRef =
        useRef<HTMLDivElement>(null);

    const position =
        useFloatingMenu(
            anchorRef,
            menuRef,
            open
        );

    useEffect(() => {
        if (!open) return;

        const handlePointer = (
            event: MouseEvent
        ) => {
            const target =
                event.target as Node;

            if (
                menuRef.current?.contains(
                    target
                )
            ) {
                return;
            }

            if (
                anchorRef.current?.contains(
                    target
                )
            ) {
                return;
            }

            onClose();
        };

        document.addEventListener(
            "mousedown",
            handlePointer
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handlePointer
            );
        };
    }, [
        open,
        onClose,
        anchorRef,
    ]);

    if (
        typeof document ===
        "undefined"
    ) {
        return null;
    }

    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    ref={menuRef}
                    role="menu"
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
                        duration: 0.14,
                    }}
                    style={{
                        position:
                            "fixed",
                        top: position.top,
                        left: position.left,
                        width: 224,
                        zIndex: 9999,
                        transformOrigin:
                            position.transformOrigin,
                    }}
                    className={cn(
                        "overflow-hidden rounded-2xl",
                        "border border-white/10",
                        "bg-[#090909]/95",
                        "backdrop-blur-3xl",
                        "shadow-[0_24px_80px_rgba(0,0,0,0.45)]",
                        className
                    )}
                >
                    <MenuItem
                        icon={
                            <Pencil
                                size={15}
                            />
                        }
                        label="Rename"
                        onClick={() => {
                            onRename?.();
                            onClose();
                        }}
                    />

                    <div className="mx-2 h-px bg-white/10" />

                    <MenuItem
                        destructive
                        icon={
                            <Trash2
                                size={15}
                            />
                        }
                        label="Delete"
                        onClick={() => {
                            onDelete?.();
                            onClose();
                        }}
                    />
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}

interface MenuItemProps {
    icon: React.ReactNode;
    label: string;
    destructive?: boolean;
    onClick?: () => void;
}

const MenuItem = memo(
    function MenuItem({
        icon,
        label,
        destructive = false,
        onClick,
    }: MenuItemProps) {
        return (
            <motion.button
                role="menuitem"
                type="button"
                whileHover={{
                    x: 2,
                }}
                whileTap={{
                    scale: 0.98,
                }}
                onClick={onClick}
                className={cn(
                    "flex w-full items-center gap-3 px-4 py-3",
                    "text-sm transition-colors",
                    destructive
                        ? "text-red-300 hover:bg-red-500/10"
                        : "text-white/80 hover:bg-white/5"
                )}
            >
                {icon}

                <span className="flex-1 text-left">
                    {label}
                </span>
            </motion.button>
        );
    }
);

export default memo(
    PremiumConversationMenu
);