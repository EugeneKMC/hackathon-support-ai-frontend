export type ChatRole = "user" | "assistant";

export type ChatHistoryMessage = {
  role: ChatRole;
  content: string;
};

export type ChatRequest = {
  clientId: string;
  messages: ChatHistoryMessage[];
};

export type ChatIntent =
  | "invoice_status"
  | "seat_availability"
  | "service_requests"
  | "general"
  | "unknown";

export type ChatMode = "agent" | "fallback";

// Raw 200 payload from POST /api/chat — returned directly, NOT wrapped in BaseResponse.
export type ChatResponse = {
  reply: string;
  intent: ChatIntent;
  confidence: number;
  requires_human: boolean;
  summary: string;
  mode: ChatMode;
};
