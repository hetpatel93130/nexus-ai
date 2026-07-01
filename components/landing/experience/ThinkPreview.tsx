"use client";

import { motion } from "framer-motion";
import StreamingText from "@/components/ui/StreamingText";
import PromptBubble from "@/components/ui/PromptBubble";
import ResponseBubble from "@/components/ui/ResponseBubble";

export default function ThinkPreview() {
    return (
        <div className="space-y-8">
            <PromptBubble>
                Explain quantum computing in simple words.
            </PromptBubble>

            <ResponseBubble>
                <StreamingText
                    text="Imagine trying every possible path through a maze at the same time instead of one by one. Quantum computers use the strange rules of quantum physics to solve certain problems much faster than traditional computers."
                />
            </ResponseBubble>
        </div>
    );
}