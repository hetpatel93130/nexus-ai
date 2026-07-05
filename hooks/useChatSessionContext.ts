"use client";

import { useContext } from "react";
import { ChatSessionContext } from "@/components/providers/ChatSessionProvider";

export function useChatSessionContext() {
    const context = useContext(ChatSessionContext);

    if (!context) {
        throw new Error(
            "useChatSessionContext must be used inside ChatSessionProvider."
        );
    }

    return context;
}