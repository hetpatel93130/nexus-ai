import type { Message } from "@/types/chat";

const greeting = /^(?:hi+|hello+|hey+|yo|thanks|thank you|ok(?:ay)?|testing|test|new chat)[.!?\s]*$/i;

function shortTitle(text: string) {
  const chars = Array.from(text.trim().replace(/\s+/gu, " "));
  if (chars.length <= 42) return chars.join("");
  return (
    chars
      .slice(0, 42)
      .join("")
      .replace(/\s+\S{0,10}$/u, "") + "…"
  );
}

export function generateConversationTitle(messages: Message[]): string {
  let fallback = "New Chat";
  for (const m of messages) {
    if (m.sender !== "user") continue;
    const text = m.message?.trim() || m.attachments?.[0]?.name || "";
    if (!text) continue;
    if (greeting.test(text)) {
      fallback = shortTitle(text);
      continue;
    }
    return shortTitle(text);
  }
  return fallback;
}

// Old clients removed symbols before saving. Only replace exact legacy outputs.
export function restoreTitle(saved: string, messages: Message[]) {
  const first = messages.find((m) => m.sender === "user");
  if (!first?.message || first.titlePinned) return saved;
  const stripped = first.message
    .replace(/\s+/g, " ")
    .replace(/[^\w\s-]/g, "")
    .trim();
  const legacy = (stripped.length > 42 ? stripped.slice(0, 42) + "..." : stripped).replace(
    /\w\S*/g,
    (word) => word[0].toUpperCase() + word.slice(1).toLowerCase(),
  );
  if (
    saved === "New Chat" ||
    (saved === legacy && (greeting.test(saved) || /[+*/=×÷^%−]/u.test(first.message)))
  ) {
    return generateConversationTitle(messages);
  }
  return saved;
}

export function nextTitle(title: string, previous: Message[], messages: Message[]) {
  if (title !== "New Chat" && !greeting.test(title)) return title;
  const first = previous.find((m) => m.sender === "user");
  if (first?.titlePinned || (title !== "New Chat" && first?.message.trim() !== title)) return title;
  return generateConversationTitle(messages);
}
