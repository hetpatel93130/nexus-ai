"use client";

import { SessionProvider } from "next-auth/react";

import ChatSessionProvider from "./ChatSessionProvider";

interface AppProvidersProps {
    children: React.ReactNode;
}

export default function AppProviders({
    children,
}: AppProvidersProps) {
    return (
        <SessionProvider>
            <ChatSessionProvider>
                {children}
            </ChatSessionProvider>
        </SessionProvider>
    );
}