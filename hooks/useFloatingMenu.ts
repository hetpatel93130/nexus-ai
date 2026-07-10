"use client";

import {
    RefObject,
    useCallback,
    useLayoutEffect,
    useState,
} from "react";

export interface FloatingMenuPosition {
    top: number;
    left: number;
    transformOrigin: string;
}

const GAP = 8;
const PADDING = 12;

export function useFloatingMenu(
    anchorRef: RefObject<HTMLElement | null>,
    menuRef: RefObject<HTMLElement | null>,
    open: boolean
) {
    const [position, setPosition] =
        useState<FloatingMenuPosition>({
            top: 0,
            left: 0,
            transformOrigin:
                "top right",
        });

    const update =
        useCallback(() => {
            if (
                !anchorRef.current ||
                !menuRef.current
            ) {
                return;
            }

            const anchor =
                anchorRef.current.getBoundingClientRect();

            const menu =
                menuRef.current.getBoundingClientRect();

            let left =
                anchor.right -
                menu.width;

            if (left < PADDING) {
                left = PADDING;
            }

            if (
                left +
                menu.width >
                window.innerWidth -
                PADDING
            ) {
                left =
                    window.innerWidth -
                    menu.width -
                    PADDING;
            }

            const fitsBelow =
                anchor.bottom +
                GAP +
                menu.height <
                window.innerHeight -
                PADDING;

            const top =
                fitsBelow
                    ? anchor.bottom +
                    GAP
                    : anchor.top -
                    menu.height -
                    GAP;

            setPosition({
                top,
                left,
                transformOrigin:
                    fitsBelow
                        ? "top right"
                        : "bottom right",
            });
        }, [anchorRef, menuRef]);

    useLayoutEffect(() => {
        if (!open) return;

        requestAnimationFrame(
            update
        );

        window.addEventListener(
            "resize",
            update
        );

        window.addEventListener(
            "scroll",
            update,
            true
        );

        return () => {
            window.removeEventListener(
                "resize",
                update
            );

            window.removeEventListener(
                "scroll",
                update,
                true
            );
        };
    }, [open, update]);

    return position;
}