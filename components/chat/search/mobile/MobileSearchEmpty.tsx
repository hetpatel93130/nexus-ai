"use client";

import { memo } from "react";
import { SearchX } from "lucide-react";

interface MobileSearchEmptyProps {
    query: string;
}

function MobileSearchEmpty({
    query,
}: MobileSearchEmptyProps) {
    return (
        <div
            className="
flex
flex-1

flex-col

items-center
justify-center

px-8

text-center
"
        >
            <div
                className="
flex

h-20
w-20

items-center
justify-center

rounded-full

border
border-white/10

bg-white/[0.04]
"
            >
                <SearchX
                    size={30}
                    className="text-cyan-300"
                />
            </div>

            <h2
                className="
mt-6

text-xl

font-semibold

text-white
"
            >
                No conversations found
            </h2>

            <p
                className="
mt-3

max-w-[260px]

text-sm

leading-6

text-white/45
"
            >
                No conversation matches{" "}
                <span className="text-cyan-300">
                    "{query}"
                </span>
                .
            </p>
        </div>
    );
}

export default memo(
    MobileSearchEmpty
);