"use client";

import { useQuery } from "@tanstack/react-query";
import { getServiceRequests } from "@/api/client/service-requests/fetch/get-service-requests";
import type { ListParams } from "@/types/generic";

export const SERVICE_REQUESTS_LIST_QUERY_KEY = (params: ListParams) =>
  ["service-requests", "list", params] as const;

const useServiceRequests = (params: ListParams) => {
  return useQuery({
    queryKey: SERVICE_REQUESTS_LIST_QUERY_KEY(params),
    queryFn: () => getServiceRequests(params),
    staleTime: 5 * 60 * 1000,
  });
};

export default useServiceRequests;
