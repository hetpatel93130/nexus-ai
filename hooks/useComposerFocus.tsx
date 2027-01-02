"use client";

import { useCallback } from "react";

let composer: HTMLTextAreaElement | null =
    null;

export function registerComposer(
    element: HTMLTextAreaElement | null
) {
    composer = element;
}

export function focusComposer() {
    if (!composer) return;

    requestAnimationFrame(() => {
        // Keep any text the user selected before this animation frame.
        if (!composer || (document.activeElement === composer && composer.selectionStart !== composer.selectionEnd)) return;
        composer?.focus({
            preventScroll: true,
        });

        const length =
            composer?.value.length ?? 0;

        composer?.setSelectionRange(
            length,
            length
        );

        composer?.scrollIntoView({
            block: "nearest",
        });
    });
}

export function blurComposer() {
    composer?.blur();
}

export function useComposerFocus() {
    const register =
        useCallback(
            (
                element: HTMLTextAreaElement | null
            ) => {
                registerComposer(
                    element
                );
            },
            []
        );

    const focus =
        useCallback(() => {
            focusComposer();
        }, []);

    const blur =
        useCallback(() => {
            blurComposer();
        }, []);

    return {
        registerComposer:
            register,
        focusComposer:
            focus,
        blurComposer:
            blur,
    };
}