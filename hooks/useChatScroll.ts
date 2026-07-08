"use client";

import {
    RefObject,
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from "react";

interface UseChatScrollOptions {
    messageCount: number;
    conversationId: string | null;
    enabled: boolean;
}

interface UseChatScrollResult {
    scrollRef: RefObject<HTMLDivElement | null>;
    contentRef: RefObject<HTMLDivElement | null>;
    isAtBottom: boolean;
    scrollToBottom: (smooth?: boolean) => void;
}

const BOTTOM_THRESHOLD = 140;

export function useChatScroll({
    messageCount,
    conversationId,
    enabled,
}: UseChatScrollOptions): UseChatScrollResult {
    const scrollRef =
        useRef<HTMLDivElement>(null);

    const contentRef =
        useRef<HTMLDivElement>(null);

    const resizeObserver =
        useRef<ResizeObserver | null>(null);

    const restoreConversationRef =
        useRef<string | null>(null);

    const isAtBottomRef =
        useRef(true);

    const [isAtBottom, setIsAtBottom] =
        useState(true);

    const scrollToBottom =
        useCallback(
            (smooth = false) => {
                const container =
                    scrollRef.current;

                if (!container) {
                    return;
                }

                container.scrollTo({
                    top: container.scrollHeight,
                    behavior: smooth
                        ? "smooth"
                        : "auto",
                });
            },
            []
        );

    const updateBottomState =
        useCallback(() => {
            const container =
                scrollRef.current;

            if (!container) {
                return;
            }

            const distance =
                container.scrollHeight -
                container.scrollTop -
                container.clientHeight;

            const atBottom =
                distance <=
                BOTTOM_THRESHOLD;

            if (
                isAtBottomRef.current !==
                atBottom
            ) {
                isAtBottomRef.current =
                    atBottom;

                setIsAtBottom(
                    atBottom
                );
            }
        }, []);

    useEffect(() => {
        const container =
            scrollRef.current;

        if (!container) {
            return;
        }

        updateBottomState();

        const onScroll = () => {
            updateBottomState();
        };

        container.addEventListener(
            "scroll",
            onScroll,
            {
                passive: true,
            }
        );

        return () => {
            container.removeEventListener(
                "scroll",
                onScroll
            );
        };
    }, [updateBottomState]);

    useLayoutEffect(() => {
        if (!enabled) {
            return;
        }

        if (!conversationId) {
            return;
        }

        if (messageCount === 0) {
            restoreConversationRef.current =
                conversationId;
            return;
        }

        if (
            restoreConversationRef.current ===
            conversationId
        ) {
            return;
        }

        restoreConversationRef.current =
            conversationId;

        scrollToBottom(false);

        isAtBottomRef.current = true;
        setIsAtBottom(true);
    }, [
        conversationId,
        enabled,
        messageCount,
        scrollToBottom,
    ]);

    useEffect(() => {
        const container =
            scrollRef.current;

        const content =
            contentRef.current;

        if (
            !container ||
            !content
        ) {
            return;
        }

        resizeObserver.current?.disconnect();

        resizeObserver.current =
            new ResizeObserver(() => {
                updateBottomState();

                if (
                    !isAtBottomRef.current
                ) {
                    return;
                }

                scrollToBottom(false);
            });

        resizeObserver.current.observe(content);
        resizeObserver.current.observe(container);
        return () => {
            resizeObserver.current?.disconnect();
            resizeObserver.current = null;
        };
    }, [updateBottomState]);

    useLayoutEffect(() => {
        if (!enabled) {
            return;
        }

        if (!isAtBottomRef.current) {
            return;
        }

        scrollToBottom(false);
    }, [
        messageCount,
        enabled,
        scrollToBottom,
    ]);

    useEffect(() => {
        const container =
            scrollRef.current;

        if (!container) {
            return;
        }

        const images =
            Array.from(
                container.querySelectorAll("img")
            );

        if (images.length === 0) {
            return;
        }

        const listeners: Array<() => void> =
            [];

        for (const image of images) {
            if (image.complete) {
                continue;
            }

            const handleLoad = () => {
                updateBottomState();

                if (
                    isAtBottomRef.current
                ) {
                    scrollToBottom(false);
                }
            };

            image.addEventListener(
                "load",
                handleLoad,
                {
                    once: true,
                }
            );

            listeners.push(() =>
                image.removeEventListener(
                    "load",
                    handleLoad
                )
            );
        }

        return () => {
            for (const remove of listeners) {
                remove();
            }
        };
    }, [
        messageCount,
        scrollToBottom,
        updateBottomState,
    ]);

    useEffect(() => {
        return () => {
            resizeObserver.current?.disconnect();
            resizeObserver.current = null;
        };
    }, []);

    return {
        scrollRef,
        contentRef,
        isAtBottom,
        scrollToBottom,
    };
}