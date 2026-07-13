"use client";

import DesktopWorkspace from "./DesktopWorkspace";
import MobileWorkspace from "./MobileWorkspace";

import { useIsMobile } from "@/hooks/useIsMobile";

interface WorkspaceHomeProps {
    hasMessages: boolean;
    children?: React.ReactNode;
}

export default function WorkspaceHome(
    props: WorkspaceHomeProps
) {
    const isMobile = useIsMobile();

    if (isMobile === null) {
        return null;
    }

    return isMobile
        ? <MobileWorkspace {...props} />
        : <DesktopWorkspace {...props} />;
}