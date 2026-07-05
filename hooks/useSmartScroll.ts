"use client";

import {
    useCallback,
    useEffect,
    useLayoutEffect,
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

    const isAtBottomRef =
        useRef(true);

    const firstScroll =
        useRef(true);

    const animationFrameRef =
        useRef<number | null>(null);

    const runningRef =
        useRef(false);

    const scrollToBottom =
        useCallback(
            (smooth = false) => {
                const el =
                    scrollRef.current;

                if (!el) return;

                el.scrollTo({
                    top: el.scrollHeight,
                    behavior: smooth
                        ? "smooth"
                        : "auto",
                });
            },
            []
        );


    const stopFollowing =
        useCallback(() => {
            runningRef.current =
                false;

            if (
                animationFrameRef.current !==
                null
            ) {
                cancelAnimationFrame(
                    animationFrameRef.current
                );

                animationFrameRef.current =
                    null;
            }
        }, []);

    const startFollowing =
        useCallback(() => {
            if (
                runningRef.current
            ) {
                return;
            }

            runningRef.current =
                true;

            const tick = () => {
                if (
                    !runningRef.current
                ) {
                    return;
                }

                const el =
                    scrollRef.current;

                if (
                    !el
                ) {
                    runningRef.current =
                        false;
                    return;
                }

                if (
                    isAtBottomRef.current
                ) {
                    el.scrollTop =
                        el.scrollHeight;
                }

                animationFrameRef.current =
                    requestAnimationFrame(
                        tick
                    );
            };

            animationFrameRef.current =
                requestAnimationFrame(
                    tick
                );
        }, []);

    useEffect(() => {
        const el =
            scrollRef.current;

        if (!el) return;

        const onScroll = () => {
            const distance =
                el.scrollHeight -
                el.scrollTop -
                el.clientHeight;

            const atBottom =
                distance < 120;

            isAtBottomRef.current =
                atBottom;

            setIsAtBottom(
                atBottom
            );

            if (
                atBottom
            ) {
                startFollowing();
            } else {
                stopFollowing();
            }
        };

        el.addEventListener(
            "scroll",
            onScroll,
            {
                passive: true,
            }
        );

        onScroll();

        return () => {
            stopFollowing();

            el.removeEventListener(
                "scroll",
                onScroll
            );
        };
    }, [
        startFollowing,
        stopFollowing,
    ]);

    useLayoutEffect(() => {
        if (
            !isAtBottomRef.current
        ) {
            return;
        }

        if (firstScroll.current) {
            firstScroll.current = false;

            // ❌ DO NOT auto scroll on mount
            return;
        }

        startFollowing();
    }, [
        dependency,
        scrollToBottom,
        startFollowing,
    ]);

    useEffect(() => {
        return () => {
            stopFollowing();
        };
    }, [stopFollowing]);

    return {
        scrollRef,
        isAtBottom,
        scrollToBottom,
    };
}