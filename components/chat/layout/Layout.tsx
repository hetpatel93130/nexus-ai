"use client";

import DesktopLayout from "./DesktopLayout";
import MobileLayout from "./MobileLayout";

import { useIsMobile } from "@/hooks/useIsMobile";

import type {
    ChatAttachment,
    Message,
} from "@/types/chat";

interface LayoutProps {

    messages: Message[];

    input: string;

    files: ChatAttachment[];

    isLoading: boolean;

    onInputChange: (value: string) => void;

    onFilesChange: (
        files: ChatAttachment[]
    ) => void;

    onSend: () => void;
    onStop: () => void;
}

export default function Layout(
    props: LayoutProps
) {
    const isMobile = useIsMobile();

    if (isMobile === null) {
        return null;
    }

    return isMobile ? (
        <MobileLayout {...props} />
    ) : (
        <DesktopLayout {...props} />
    );
}