import type { Invoice } from "@/types/invoice/invoice-types";

export type MessageSender = "user" | "assistant";

type BaseMessage = {
  id: string;
  sender: MessageSender;
  // Pre-formatted, human-readable time label (e.g. "10:42 AM").
  timestamp: string;
};

// Plain chat bubble — used for user messages and short assistant replies.
export type TextMessage = BaseMessage & {
  kind: "text";
  body: string;
};

// Rich, email-style assistant reply that embeds an invoice data card.
export type InvoiceMessage = BaseMessage & {
  kind: "invoice";
  sender: "assistant";
  greeting: string;
  invoice: Invoice;
};

export type SupportMessage = TextMessage | InvoiceMessage;
