"use client";

import { useCallback } from "react";

import { useChatSessionContext } from "./useChatSessionContext";

export type WorkspaceAction =
    | "research"
    | "create"
    | "code"
    | "image"
    | "think"
    | "automate";

export interface StartWorkflowOptions {
    forceNewChat?: boolean;
}

export interface WorkspaceActionResult {
    sessionId: string;
    workflow: WorkspaceAction;
    created: boolean;
}

export function useWorkspaceActions() {
    const {
        createSession,
        currentSessionId,
    } = useChatSessionContext();

    const startWorkflow = useCallback(
        (
            workflow: WorkspaceAction,
            options: StartWorkflowOptions = {}
        ): WorkspaceActionResult => {
            const {
                forceNewChat = false,
            } = options;

            if (
                !forceNewChat &&
                currentSessionId
            ) {
                return {
                    sessionId:
                        currentSessionId,
                    workflow,
                    created: false,
                };
            }

            const sessionId =
                createSession();

            return {
                sessionId,
                workflow,
                created: true,
            };
        },
        [
            createSession,
            currentSessionId,
        ]
    );

    const newChat = useCallback(() => {
        const sessionId =
            createSession();

        return {
            sessionId,
            created: true,
        };
    }, [createSession]);

    const startResearch =
        useCallback(
            () =>
                startWorkflow(
                    "research"
                ),
            [startWorkflow]
        );

    const startCreate =
        useCallback(
            () =>
                startWorkflow(
                    "create"
                ),
            [startWorkflow]
        );

    const startCode =
        useCallback(
            () =>
                startWorkflow(
                    "code"
                ),
            [startWorkflow]
        );

    const startImage =
        useCallback(
            () =>
                startWorkflow(
                    "image"
                ),
            [startWorkflow]
        );

    const startThink =
        useCallback(
            () =>
                startWorkflow(
                    "think"
                ),
            [startWorkflow]
        );

    const startAutomate =
        useCallback(
            () =>
                startWorkflow(
                    "automate"
                ),
            [startWorkflow]
        );

    return {
        startWorkflow,
        newChat,
        startResearch,
        startCreate,
        startCode,
        startImage,
        startThink,
        startAutomate,
    };
}