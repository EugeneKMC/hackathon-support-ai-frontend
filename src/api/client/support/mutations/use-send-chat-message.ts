"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "@/components/ui/sonner";
import sendChatMessage from "@/api/client/support/mutations/send-chat-message";
import { ChatResponse } from "@/types/support/chat-types";
import { ErrorResponse } from "@/types/generic";

type Options = {
  onSuccess?: (data: ChatResponse) => void;
};

// No success toast: the rendered assistant reply is the success signal.
// Documented exception to the toast-every-write rule (chat replies are
// conversational, not CRUD confirmations). No query invalidation either —
// chat history is client-side only.
const useSendChatMessage = (options?: Options) => {
  return useMutation({
    mutationFn: sendChatMessage,
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (err: ErrorResponse) => {
      toast.error(err.detail ?? "Couldn't reach support");
    },
  });
};

export default useSendChatMessage;
