"use client";

import { useQuery } from "@tanstack/react-query";
import { getSeats } from "@/api/client/seats/fetch/get-seats";
import type { ListParams } from "@/types/generic";

export const SEATS_LIST_QUERY_KEY = (params: ListParams) =>
  ["seats", "list", params] as const;

const useSeats = (params: ListParams) => {
  return useQuery({
    queryKey: SEATS_LIST_QUERY_KEY(params),
    queryFn: () => getSeats(params),
    staleTime: 5 * 60 * 1000,
  });
};

export default useSeats;
