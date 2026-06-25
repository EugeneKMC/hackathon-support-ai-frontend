import clientFetch from "@/api/client/client-fetch";
import { MeResponse } from "@/types/auth/auth-types";

export const getMe = async (): Promise<MeResponse> => {
  return await clientFetch<MeResponse>({
    url: "/auth/me",
    method: "GET",
  });
};
