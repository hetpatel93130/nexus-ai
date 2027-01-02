"use client";
import MessageBubble, { type TurnActions } from "../MessageBubble";
import type { Message } from "@/types/chat";

export default function MessageList({ messages, ...actions }: TurnActions & { messages: Message[] }) {
  return (
    <div className="nx-turns" role="log" aria-label="Conversation" aria-relevant="additions">
      {messages.map((message, i) => (
        <MessageBubble
          key={message.id}
          message={message}
          previous={messages[i - 1]}
          last={i === messages.length - 1}
          {...actions}
        />
      ))}
    </div>
  );
}
