"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

export function useSmartScroll(
    dependency: unknown
) {
    const scrollRef =
        useRef<HTMLDivElement>(null);

    const [isAtBottom, setIsAtBottom] =
        useState(true);

    const scrollToBottom =
        useCallback(
            (smooth = true) => {
                const el = scrollRef.current;

                if (!el) return;

                el.scrollTo({
                    top: el.scrollHeight,
                    behavior: smooth ? "smooth" : "auto",
                });
            },
            []
        );

    useEffect(() => {
        const el = scrollRef.current;

        if (!el) return;

        const onScroll = () => {
            const threshold = 120;

            const distance =
                el.scrollHeight -
                el.scrollTop -
                el.clientHeight;

            setIsAtBottom(
                distance < threshold
            );
        };

        el.addEventListener(
            "scroll",
            onScroll,
            {
                passive: true,
            }
        );

        onScroll();

        return () =>
            el.removeEventListener(
                "scroll",
                onScroll
            );
    }, []);

    useEffect(() => {
        if (isAtBottom) {
            scrollToBottom();
        }
    }, [
        dependency,
        isAtBottom,
        scrollToBottom,
    ]);

    return {
        scrollRef,
        isAtBottom,
        scrollToBottom,
    };
}