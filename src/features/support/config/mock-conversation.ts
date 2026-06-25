import type { SupportMessage } from "@/features/support/types/support-types";

// Static seeded thread. Will be replaced by Twilio-backed messages later.
export const mockConversation: SupportMessage[] = [
  {
    id: "m1",
    sender: "user",
    kind: "text",
    timestamp: "10:41 AM",
    body: "Give me my latest invoice. I'm from Nexus.",
  },
  {
    id: "m2",
    sender: "assistant",
    kind: "invoice",
    timestamp: "10:41 AM",
    greeting:
      "Here's your latest invoice on file. Let me know if you need anything else.",
    invoice: {
      id: "inv-ws-2026-0005",
      invoiceNumber: "WS-2026-0005",
      amount: 80845,
      currency: "PHP",
      status: "overdue",
      issuedDate: "2026-06-01",
      dueDate: "2026-07-01",
    },
  },
  {
    id: "m3",
    sender: "user",
    kind: "text",
    timestamp: "10:42 AM",
    body: "Thank you!",
  },
  {
    id: "m4",
    sender: "assistant",
    kind: "text",
    timestamp: "10:42 AM",
    body: "You're welcome! I'm here whenever you need a hand.",
  },
];

// Deterministic canned reply appended after a user sends a new message.
export const CANNED_ASSISTANT_REPLY =
  "Thanks! Let me look into that for you.";

export const QUICK_REPLIES = [
  "Thank you!",
  "Received, thank you.",
  "Well received, thanks.",
] as const;

export const ASSISTANT_NAME = "Support Agent";
export const ASSISTANT_STATUS = "Automated · usually replies instantly";
export const ASSISTANT_FOOTER = "KMC Solutions · Automated response";
export const FALLBACK_ACCOUNT_NAME = "Nexus";
export const FALLBACK_USER_NAME = "there";
