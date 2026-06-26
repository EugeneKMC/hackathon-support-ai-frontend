import type { ChatHistoryMessage } from "@/types/support/chat-types";
import type { SupportMessage } from "@/features/support/types/support-types";

// Maps the rendered thread to the backend's history payload. Only text bubbles
// carry chat content — invoice bubbles and any local-only greeting are excluded
// (greetings are never persisted in the messages array).
export const buildChatHistory = (
  messages: SupportMessage[],
): ChatHistoryMessage[] =>
  messages
    .filter((message) => message.kind === "text")
    .map((message) => ({
      role: message.sender,
      content: message.body,
    }));
