"use client";
import { memo, useState, type ReactNode } from "react";
import { Maximize2, Minimize2 } from "lucide-react";
import CopyButton from "./CopyButton";

function CodeBlock({
  language = "text",
  code,
  children,
}: {
  language?: string;
  code: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const lines = code.split("\n").length;
  return (
    <section className="nx-code" data-expanded={open}>
      <header>
        <span>{language}</span>
        {lines > 14 && (
          <button
            aria-label={open ? "Collapse code" : "Expand code"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        )}
        <CopyButton text={code} label="Copy Code" />
      </header>
      <pre tabIndex={0}>
        <span aria-hidden="true">{Array.from({ length: lines }, (_, i) => i + 1).join("\n")}</span>
        {children}
      </pre>
    </section>
  );
}
export default memo(CodeBlock);
