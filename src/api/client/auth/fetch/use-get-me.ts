"use client";

import { useQuery } from "@tanstack/react-query";
import { getMe } from "@/api/client/auth/fetch/get-me";

export const ME_QUERY_KEY = ["auth", "me"] as const;

const useGetMe = (enabled: boolean) => {
  return useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: getMe,
    enabled,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};

export default useGetMe;
