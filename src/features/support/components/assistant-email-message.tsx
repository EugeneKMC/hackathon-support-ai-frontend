"use client";

import { RiReplyFill, RiShareForwardFill } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import AssistantAvatar from "@/features/support/components/assistant-avatar";
import InvoiceMessageCard from "@/features/support/components/invoice-message-card";
import QuickReplies from "@/features/support/components/quick-replies";
import {
  ASSISTANT_FOOTER,
  ASSISTANT_NAME,
} from "@/features/support/config/mock-conversation";
import type { Invoice } from "@/types/invoice/invoice-types";

type Props = {
  greeting: string;
  invoice: Invoice;
  timestamp: string;
  userName: string;
  accountName: string;
  onQuickReply: (reply: string) => void;
  onReply: () => void;
  onForward: () => void;
};

const AssistantEmailMessage = ({
  greeting,
  invoice,
  timestamp,
  userName,
  accountName,
  onQuickReply,
  onReply,
  onForward,
}: Props) => {
  return (
    <div className="flex items-start gap-2">
      <AssistantAvatar />

      <div className="w-full max-w-[85%] space-y-3 rounded-xl border border-border bg-background p-4 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">
            {ASSISTANT_NAME}
          </p>
          <span className="shrink-0 text-xs text-foreground-300">
            {timestamp}
          </span>
        </div>

        <div className="space-y-1">
          <p className="text-sm text-foreground">
            Hi {userName}, {greeting}
          </p>
          <p className="text-sm text-foreground-200">Account: {accountName}</p>
        </div>

        <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
          Invoices · 1
        </p>

        <InvoiceMessageCard invoice={invoice} />

        <hr className="border-border" />

        <p className="text-xs text-foreground-300">{ASSISTANT_FOOTER}</p>

        <QuickReplies onSelect={onQuickReply} />

        <div className="flex flex-wrap gap-2 pt-1">
          <Button type="button" variant="outline" size="sm" onClick={onReply}>
            <RiReplyFill aria-hidden />
            Reply
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={onForward}>
            <RiShareForwardFill aria-hidden />
            Forward
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AssistantEmailMessage;
