"use client";

import {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    addSession,
    createSession,
    deleteSession as removeSession,
    loadStorage,
    renameSession as renameStoredSession,
    saveStorage,
    setActiveSession,
    updateSession,
} from "@/lib/chatStorage";

import type { Message } from "@/types/chat";
import type {
    ChatSession,
    ChatStorage,
} from "@/types/chatSession";

export function useChatSessions() {
    const [storage, setStorage] =
        useState<ChatStorage>({
            sessions: [],
            activeSessionId: null,
        });

    useEffect(() => {
        let loaded = loadStorage();

        if (loaded.sessions.length === 0) {
            const session =
                createSession();

            loaded = addSession(
                loaded,
                session
            );
        }

        setStorage(loaded);
    }, []);

    useEffect(() => {
        saveStorage(storage);
    }, [storage]);

    const currentSession =
        useMemo(() => {
            return (
                storage.sessions.find(
                    session =>
                        session.id ===
                        storage.activeSessionId
                ) ??
                storage.sessions[0] ??
                null
            );
        }, [storage]);

    const newChat =
        useCallback(() => {
            const session =
                createSession();

            setStorage(previous =>
                addSession(
                    previous,
                    session
                )
            );
        }, []);

    const switchChat =
        useCallback(
            (id: string) => {
                setStorage(previous =>
                    setActiveSession(
                        previous,
                        id
                    )
                );
            },
            []
        );

    const renameChat =
        useCallback(
            (
                id: string,
                title: string
            ) => {
                setStorage(previous =>
                    renameStoredSession(
                        previous,
                        id,
                        title
                    )
                );
            },
            []
        );

    const deleteChat =
        useCallback(
            (id: string) => {
                setStorage(previous =>
                    removeSession(
                        previous,
                        id
                    )
                );
            },
            []
        );

    const updateMessages =
        useCallback(
            (
                messages: Message[]
            ) => {
                if (!currentSession)
                    return;

                const updated: ChatSession = {
                    ...currentSession,
                    messages,
                    updatedAt: Date.now(),
                };

                setStorage(previous =>
                    updateSession(
                        previous,
                        updated
                    )
                );
            },
            [currentSession]
        );

    return {
        sessions:
            storage.sessions,

        currentSession,

        messages:
            currentSession
                ?.messages ?? [],

        newChat,

        switchChat,

        renameChat,

        deleteChat,

        updateMessages,
    };
}