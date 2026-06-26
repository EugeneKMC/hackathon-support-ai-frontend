import clientFetch from "@/api/client/client-fetch";
import { ChatRequest, ChatResponse } from "@/types/support/chat-types";

const sendChatMessage = async (data: ChatRequest): Promise<ChatResponse> => {
  return await clientFetch<ChatResponse>({
    url: "/chat",
    method: "POST",
    data,
  });
};

export default sendChatMessage;
