import type { MessageSource } from "@/types/chat";
import { webUrl } from "../messages/reply";

export default function MessageSources({ sources }: { sources?: MessageSource[] }) {
  if (!sources?.some((s) => webUrl(s.url))) return null;
  return (
    <details className="nx-references">
      <summary>Sources · {sources.filter((s) => webUrl(s.url)).length}</summary>
      {sources.map((s, i) => {
        const href = webUrl(s.url);
        if (!href) return null;
        const host = new URL(href).hostname.replace(/^www\./, "");
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer">
            <b>{host[0].toUpperCase()}</b>
            <span>
              {s.title}
              <small>
                [{i + 1}] {host}
              </small>
            </span>
          </a>
        );
      })}
    </details>
  );
}
