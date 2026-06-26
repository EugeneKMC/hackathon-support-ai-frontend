export const QUICK_REPLIES = [
  "Thank you!",
  "Received, thank you.",
  "Well received, thanks.",
] as const;

// Local-only greeting bubble for the empty thread. Never sent to the backend
// as chat history.
export const ASSISTANT_GREETING =
  "Hi! I'm your support agent. How can I help you today?";

export const ASSISTANT_NAME = "Support Agent";
export const ASSISTANT_STATUS = "Automated · usually replies instantly";
export const ASSISTANT_FOOTER = "KMC Solutions · Automated response";
export const FALLBACK_ACCOUNT_NAME = "Nexus";
export const FALLBACK_USER_NAME = "there";
