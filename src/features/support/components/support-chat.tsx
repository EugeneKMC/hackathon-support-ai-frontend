"use client";

import { useEffect, useRef, useState } from "react";
import ChatComposer from "@/features/support/components/chat-composer";
import ChatHeader from "@/features/support/components/chat-header";
import MessageList from "@/features/support/components/message-list";
import {
  ASSISTANT_GREETING,
  FALLBACK_ACCOUNT_NAME,
  FALLBACK_USER_NAME,
} from "@/features/support/config/mock-conversation";
import { buildChatHistory } from "@/features/support/helpers/build-chat-history";
import { formatClock } from "@/features/support/helpers/format-time";
import type { SupportMessage } from "@/features/support/types/support-types";
import { useAuth } from "@/features/auth/context/auth-provider";
import { getInitials } from "@/features/navigation/helpers/get-initials";
import useSendChatMessage from "@/api/client/support/mutations/use-send-chat-message";

const GREETING_ID = "assistant-greeting";

// Local-only greeting bubble: rendered for warmth but never sent as history.
const greetingMessage: SupportMessage = {
  id: GREETING_ID,
  sender: "assistant",
  kind: "text",
  timestamp: "",
  body: ASSISTANT_GREETING,
};

const SupportChat = () => {
  const { user, client } = useAuth();
  const [messages, setMessages] = useState<SupportMessage[]>([greetingMessage]);
  const [input, setInput] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const clientId = client?.clientId ?? user?.client_id;

  const userName = user?.name ?? FALLBACK_USER_NAME;
  const userInitials = getInitials(user?.name) === "?" ? "You" : getInitials(user?.name);
  const accountName = client?.companyName ?? FALLBACK_ACCOUNT_NAME;

  const { mutate, isPending } = useSendChatMessage({
    onSuccess: (response) => {
      const assistantMessage: SupportMessage = {
        id: `assistant-${Date.now()}`,
        sender: "assistant",
        kind: "text",
        timestamp: formatClock(new Date()),
        body: response.reply,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    },
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isPending]);

  const sendMessage = (body: string) => {
    const trimmed = body.trim();
    if (!trimmed || isPending || !clientId) return;

    const userMessage: SupportMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      kind: "text",
      timestamp: formatClock(new Date()),
      body: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);

    const history = buildChatHistory([
      ...messages.filter((message) => message.id !== GREETING_ID),
      userMessage,
    ]);

    mutate({ clientId, messages: history });
  };

  const handleSubmit = () => {
    sendMessage(input);
    setInput("");
  };

  const handleQuickReply = (reply: string) => {
    sendMessage(reply);
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <ChatHeader />

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
        <MessageList
          messages={messages}
          userName={userName}
          userInitials={userInitials}
          accountName={accountName}
          isTyping={isPending}
          onQuickReply={handleQuickReply}
          onReply={focusInput}
          onForward={focusInput}
        />
      </div>

      {!clientId && (
        <p className="border-t border-border px-4 py-3 text-center text-sm text-foreground-300 md:px-6">
          Sign in to chat with support
        </p>
      )}

      <ChatComposer
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        inputRef={inputRef}
        disabled={isPending || !clientId}
      />
    </div>
  );
};

export default SupportChat;
