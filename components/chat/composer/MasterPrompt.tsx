"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { WandSparkles, Undo2, Check } from "lucide-react";
import SpectrumDialog from "@/components/spectrum/Dialog";
import { focusComposer } from "@/hooks/useComposerFocus";
import { canDesign, MAX_DRAFT } from "@/lib/chat/masterPrompt";

function LetterReels() {
  return (
    <div className="nx-rewrite-art" aria-hidden="true">
      <div className="nx-reels">
        {Array.from("PROMPT", (letter, i) => (
          <span key={i} style={{ animationDelay: -i * 0.11 + "s" }}>
            <i style={{ animationDelay: -i * 0.11 + "s" }}>
              {letter + "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + letter}
            </i>
          </span>
        ))}
      </div>
      <div className="nx-flip-words">
        {["Clarity", "Structure", "Detail"].map((word, i) => (
          <span key={word} style={{ animationDelay: i * 1.6 + "s" }}>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function MasterPrompt({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (text: string) => void;
  disabled: boolean;
}) {
  const [phase, setPhase] = useState<"idle" | "confirm" | "designing" | "failed">("idle");
  const [error, setError] = useState("");
  const [original, setOriginal] = useState<string | null>(null);
  const active = useRef<AbortController | null>(null);
  useLayoutEffect(
    () => () => {
      active.current?.abort();
      active.current = null;
    },
    [value, disabled],
  );
  function close() {
    active.current?.abort();
    active.current = null;
    setPhase("idle");
    focusComposer();
  }
  async function design() {
    if (active.current || disabled) return;
    const controller = new AbortController();
    active.current = controller;
    setPhase("designing");
    try {
      const response = await fetch("/api/master-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draft: value }),
        signal: controller.signal,
      });
      const data = await response.json();
      if (active.current !== controller) return;
      if (!response.ok || typeof data?.prompt !== "string" || !data.prompt.trim()) {
        setError(
          response.status === 429
            ? "Please wait a minute before trying again."
            : "We couldn’t refine this draft. Your original is unchanged.",
        );
        setPhase("failed");
        return;
      }
      setOriginal(value);
      onChange(data.prompt);
      close();
    } catch {
      if (active.current === controller) {
        setError("Connection interrupted. Your original is unchanged.");
        setPhase("failed");
      }
    } finally {
      if (active.current === controller) active.current = null;
    }
  }
  if (original !== null)
    return (
      <div className="nx-prompt-row">
        <span role="status">
          <Check size={15} /> Master Prompt
        </span>
        <button
          type="button"
          className="nx-undo"
          title="Restore your original draft"
          onClick={() => {
            onChange(original);
            setOriginal(null);
            focusComposer();
          }}
        >
          <Undo2 size={15} /> Undo
        </button>
      </div>
    );
  if (disabled || !canDesign(value)) return null;
  const busy = phase === "designing";
  return (
    <div className="nx-prompt-row">
      <button type="button" className="nx-design" onClick={() => setPhase("confirm")} aria-haspopup="dialog">
        <WandSparkles size={16} />
        <span>Master Prompt</span>
      </button>
      <small>Free</small>
      {phase !== "idle" && (
        <SpectrumDialog title={busy ? "Designing your prompt…" : "Design a Master Prompt?"} onClose={close}>
          {busy ? (
            <>
              <LetterReels />
              <p className="nx-dialog-note" role="status">
                Refining your wording and preserving your intent…
              </p>
            </>
          ) : (
            <>
              <p className="nx-dialog-note">
                Nexus will improve grammar, clarify your goal and add useful detail. Review the result or undo
                before sending.
              </p>
              <p className="nx-dialog-note">
                Only this draft goes to DeepSeek via OpenRouter. No attachments or chat history. No message
                credits used.
              </p>
              {value.length > MAX_DRAFT && (
                <p role="alert">Shorten your draft to 6,000 characters to use Master Prompt.</p>
              )}
              {phase === "failed" && <p role="alert">{error}</p>}
            </>
          )}
          <div className="nx-dialog-buttons">
            <button type="button" className="nx-button nx-button--secondary" onClick={close}>
              {busy ? "Cancel" : "Keep original"}
            </button>
            {!busy && (
              <button
                type="button"
                className="nx-button nx-button--primary"
                disabled={value.length > MAX_DRAFT}
                onClick={design}
              >
                {phase === "failed" ? "Try again" : "Yes, design it"}
              </button>
            )}
          </div>
        </SpectrumDialog>
      )}
    </div>
  );
}
