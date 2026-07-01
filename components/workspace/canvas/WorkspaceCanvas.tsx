"use client";

import { memo, ReactNode } from "react";
import { motion } from "framer-motion";

interface WorkspaceCanvasProps {
    header: ReactNode;
    composer: ReactNode;
    suggestions: ReactNode;
    conversation: ReactNode;
}

function WorkspaceCanvas({
    header,
    composer,
    suggestions,
    conversation,
}: WorkspaceCanvasProps) {
    return (
        <motion.main
            layout
            className="relative z-10 flex min-h-screen w-full justify-center px-6"
        >
            <div className="flex w-full max-w-7xl flex-1 flex-col">
                {/* Header (always mounted) */}
                <div className="flex justify-center pt-12">
                    {header}
                </div>

                {/* Workspace body */}
                <div className="relative flex flex-1 flex-col">
                    {/* Suggestions remain mounted */}
                    <div className="mt-10">
                        {suggestions}
                    </div>

                    {/* Conversation grows naturally */}
                    <div className="flex-1 pt-8 pb-44">
                        {conversation}
                    </div>
                </div>

                {/* Composer is permanently docked */}
                <div className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-6 pb-8">
                    <div className="w-full max-w-4xl">
                        {composer}
                    </div>
                </div>
            </div>
        </motion.main>
    );
}

export default memo(WorkspaceCanvas);