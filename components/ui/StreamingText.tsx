"use client";

import { useEffect, useState } from "react";

interface StreamingTextProps {
    text: string;
    speed?: number;
}

export default function StreamingText({
    text,
    speed = 18,
}: StreamingTextProps) {
    const [displayed, setDisplayed] = useState("");

    useEffect(() => {
        setDisplayed("");

        let index = 0;

        const interval = setInterval(() => {
            index++;

            setDisplayed(text.slice(0, index));

            if (index >= text.length) {
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <span className="whitespace-pre-wrap">
            {displayed}
        </span>
    );
}