"use client";

import { useEffect, useRef, memo } from "react";

/** Sleep when the visual leaves the viewport or the browser tab is hidden.
 * Paint is static; the browser compositor handles the visual motion. */
export function useVisibleMotion<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        let inView = true;
        const update = () => {
            node.dataset.visible = String(inView && !document.hidden);
        };
        const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            update();
        }) : null;
        observer?.observe(node);
        document.addEventListener("visibilitychange", update);
        update();
        return () => {
            observer?.disconnect();
            document.removeEventListener("visibilitychange", update);
        };
    }, []);
    return ref;
}

export const Atmosphere = memo(function Atmosphere({variant="workspace"}:{variant?:"workspace"|"landing"|"pro"}) {
    const ref = useVisibleMotion<HTMLDivElement>();
    return <div ref={ref} aria-hidden="true" className={`nx-atmosphere nx-atmosphere--${variant}`}>
        <div className="nx-atmosphere-light"/>
        <div className="nx-atmosphere-particles"/>
    </div>;
});
