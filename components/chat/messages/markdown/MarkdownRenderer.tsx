"use client";
import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import type { Root, RootContent, Element } from "hast";
import { markdownComponents } from "./MarkdownComponents";
import type { MessageSource } from "@/types/chat";
import { webUrl } from "../reply";

type Props = { content: string; streaming?: boolean; sources?: MessageSource[] };

// Only resolve numbered citations against the evidence returned for this turn.
function decorate(sources: MessageSource[], streaming: boolean) {
  return () => (root: Root) => {
    function walk(node: Root | Element, tail: boolean) {
      if (
        node.type === "element" &&
        (["pre", "code", "a", "math"].includes(node.tagName) ||
          String(node.properties.className).includes("katex"))
      )
        return;
      for (let i = node.children.length - 1; i >= 0; i--) {
        const child = node.children[i];
        const last = tail && i === node.children.length - 1;
        if (child.type === "element") walk(child, last);
        if (child.type !== "text") continue;
        const parts: RootContent[] = [];
        let index = 0;
        if (sources.length)
          for (const match of child.value.matchAll(/\[(\d{1,2})\]/g)) {
            const href = webUrl(sources[Number(match[1]) - 1]?.url);
            if (!href) continue;
            parts.push(
              { type: "text", value: child.value.slice(index, match.index) },
              {
                type: "element",
                tagName: "a",
                properties: { href },
                children: [{ type: "text", value: match[0] }],
              },
            );
            index = match.index + match[0].length;
          }
        const rest = child.value.slice(index);
        const word = last && streaming ? rest.match(/\S+\s*$/u)?.[0] : undefined;
        if (!word && !index) continue;
        parts.push({ type: "text", value: word ? rest.slice(0, -word.length) : rest });
        if (word)
          parts.push({
            type: "element",
            tagName: "span",
            properties: { className: ["nx-ink"] },
            children: [{ type: "text", value: word }],
          });
        node.children.splice(i, 1, ...parts);
      }
    }
    walk(root, true);
  };
}
function MarkdownRenderer({ content, streaming = false, sources = [] }: Props) {
  const normalized = content.replace(
    /(```[\s\S]*?(?:```|$)|`[^`\n]*`)|\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g,
    (_, code, inline, block) => code ?? (inline !== undefined ? "$" + inline + "$" : "$$\n" + block + "\n$$"),
  );
  return (
    <div className="nx-prose" data-streaming={streaming}>
      <ReactMarkdown
        skipHtml
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[...(streaming ? [] : [rehypeHighlight]), rehypeKatex, decorate(sources, streaming)]}
        components={markdownComponents}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
}
export default memo(MarkdownRenderer);
