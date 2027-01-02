"use client";
import type { Components } from "react-markdown";
import type { Nodes } from "hast";
import CodeBlock from "../../CodeBlock";
import { chartRows } from "../reply";

function plain(node: Nodes): string {
  if (node.type === "text") return node.value;
  if (node.type === "element" && node.tagName === "br") return "\n";
  return "children" in node ? node.children.map(plain).join("") : "";
}

export const markdownComponents: Components = {
  span: ({ className, children, node, ...props }) =>
    className === "nx-ink" ? (
      <span key={node?.position?.start.offset ?? String(children)} className="nx-ink">
        {children}
      </span>
    ) : (
      <span className={className} {...props}>
        {children}
      </span>
    ),
  pre: ({ node, children }) => {
    const code = node?.children[0];
    if (!code || code.type !== "element" || code.tagName !== "code") return <pre>{children}</pre>;
    const language = /language-([^\s,]+)/.exec(String(code.properties.className))?.[1];
    return (
      <CodeBlock language={language} code={plain(code).replace(/\n$/, "")}>
        {children}
      </CodeBlock>
    );
  },
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  img: ({ alt, src }) =>
    typeof src === "string" && src.startsWith("https://") ? (
      <a href={src} target="_blank" rel="noopener noreferrer">
        {alt || "Open image"} ↗
      </a>
    ) : null,
  table: ({ node, children }) => {
    const body = node?.children.find((n) => n.type === "element" && n.tagName === "tbody");
    const rows =
      body?.type === "element"
        ? body.children.flatMap((row) =>
            row.type === "element" ? [row.children.filter((c) => c.type === "element").map(plain)] : [],
          )
        : [];
    const bars = chartRows(rows);
    return (
      <div className="nx-table">
        <div tabIndex={0}>
          <table>{children}</table>
        </div>
        {bars && (
          <details>
            <summary>Compare values</summary>
            {bars.map(({ label, value, unit, width }, i) => (
              <div key={i}>
                <span>{label}</span>
                <i style={{ width: width + "%" }} />
                {value}
                {unit}
              </div>
            ))}
          </details>
        )}
      </div>
    );
  },
};
