"use client";

import { memo, useEffect, useRef } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";

interface MobileSearchInputProps {
    value: string;
    onChange: (value: string) => void;
    onClose: () => void;
}

function MobileSearchInput({
    value,
    onChange,
    onClose,
}: MobileSearchInputProps) {
    const inputRef =
        useRef<HTMLInputElement>(null);

    useEffect(() => {
        requestAnimationFrame(() => {
            inputRef.current?.focus();
        });
    }, []);

    return (
        <div
            className="
relative

px-5
pb-4
pt-2
"
        >
            <div
                className="
flex
items-center
gap-3

rounded-2xl

border
border-white/10

bg-white/[0.045]

px-4
py-3.5

backdrop-blur-xl
"
            >
                <Search
                    size={18}
                    className="text-white/40"
                />

                <input
                    ref={inputRef}
                    value={value}
                    onChange={(e) =>
                        onChange(
                            e.target.value
                        )
                    }
                    placeholder="Search conversations..."
                    className="
flex-1

bg-transparent

text-[15px]
text-white

placeholder:text-white/35

outline-none
"
                />

                <AnimatePresence>
                    {value.length > 0 && (
                        <motion.button
                            initial={{
                                opacity: 0,
                                scale: 0.8,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.8,
                            }}
                            whileTap={{
                                scale: 0.92,
                            }}
                            type="button"
                            onClick={() =>
                                onChange("")
                            }
                            className="
flex

h-8
w-8

items-center
justify-center

rounded-full

bg-white/5

text-white/45
"
                        >
                            <X size={15} />
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            <button
                type="button"
                onClick={onClose}
                className="
mt-3

text-sm

font-medium

text-cyan-300
"
            >
                Cancel
            </button>
        </div>
    );
}

export default memo(
    MobileSearchInput
);