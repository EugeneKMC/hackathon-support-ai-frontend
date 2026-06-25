"use client";

import { useEffect, useRef, useState } from "react";
import ChatComposer from "@/features/support/components/chat-composer";
import ChatHeader from "@/features/support/components/chat-header";
import MessageList from "@/features/support/components/message-list";
import {
  CANNED_ASSISTANT_REPLY,
  FALLBACK_ACCOUNT_NAME,
  FALLBACK_USER_NAME,
  mockConversation,
} from "@/features/support/config/mock-conversation";
import { formatClock } from "@/features/support/helpers/format-time";
import type { SupportMessage } from "@/features/support/types/support-types";
import { useAuth } from "@/features/auth/context/auth-provider";
import { getInitials } from "@/features/navigation/helpers/get-initials";

const SupportChat = () => {
  const { user, client } = useAuth();
  const [messages, setMessages] = useState<SupportMessage[]>(mockConversation);
  const [input, setInput] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const userName = user?.name ?? FALLBACK_USER_NAME;
  const userInitials = getInitials(user?.name) === "?" ? "You" : getInitials(user?.name);
  const accountName = client?.companyName ?? FALLBACK_ACCOUNT_NAME;

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = (body: string) => {
    const trimmed = body.trim();
    if (!trimmed) return;

    // TODO: wire to Twilio — currently appends to local in-memory state only.
    const now = new Date();
    const userMessage: SupportMessage = {
      id: `user-${now.getTime()}`,
      sender: "user",
      kind: "text",
      timestamp: formatClock(now),
      body: trimmed,
    };
    const assistantMessage: SupportMessage = {
      id: `assistant-${now.getTime()}`,
      sender: "assistant",
      kind: "text",
      timestamp: formatClock(now),
      body: CANNED_ASSISTANT_REPLY,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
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
          onQuickReply={handleQuickReply}
          onReply={focusInput}
          onForward={focusInput}
        />
      </div>

      <ChatComposer
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        inputRef={inputRef}
      />
    </div>
  );
};

export default SupportChat;
