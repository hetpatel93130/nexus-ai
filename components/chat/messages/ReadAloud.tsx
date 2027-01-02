"use client";
import { useEffect, useState, useRef } from "react";
import { Volume2, Pause, Play, Square } from "lucide-react";

export default function ReadAloud({ text }: { text: string }) {
  const [state, set] = useState("idle");
  const owner = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(() => {
    function stop() {
      if (!owner.current) return;
      owner.current = null;
      window.speechSynthesis.cancel();
      set("idle");
    }
    window.addEventListener("nx-stop-reading", stop);
    return () => {
      window.removeEventListener("nx-stop-reading", stop);
      stop();
    };
  }, [text]);
  if (typeof window === "undefined" || !window.speechSynthesis || !window.SpeechSynthesisUtterance)
    return null;
  const speech = window.speechSynthesis;
  const stop = () => window.dispatchEvent(new Event("nx-stop-reading"));
  function toggle() {
    if (state === "playing") {
      speech.pause();
      set("paused");
      return;
    }
    if (state === "paused") {
      speech.resume();
      set("playing");
      return;
    }
    stop();
    const parts =
      text
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[`#*]/g, "")
        .match(/[\s\S]{1,180}(?:\s|$)|[\s\S]{1,180}/gu) ?? [];
    function next() {
      const part = parts.shift();
      if (!part) {
        owner.current = null;
        set("idle");
        return;
      }
      const line = new SpeechSynthesisUtterance(part);
      owner.current = line;
      line.onend = () => {
        if (owner.current === line) next();
      };
      line.onerror = () => {
        if (owner.current === line) {
          owner.current = null;
          set("failed");
        }
      };
      speech.speak(line);
    }
    set("playing");
    speech.resume();
    next();
  }
  const label = state === "playing" ? "Pause reading" : state === "paused" ? "Resume reading" : "Read aloud";
  return (
    <>
      <button title={label} aria-label={label} onClick={toggle}>
        {state === "playing" ? <Pause /> : state === "paused" ? <Play /> : <Volume2 />}
      </button>
      {(state === "playing" || state === "paused") && (
        <button title="Stop reading" aria-label="Stop reading" onClick={stop}>
          <Square />
        </button>
      )}
      {state === "failed" && <span role="alert">Speech unavailable</span>}
    </>
  );
}
