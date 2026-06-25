"use client";

import { useQuery } from "@tanstack/react-query";
import { getSeatSummary } from "@/api/client/seats/fetch/get-seat-summary";

export const SEAT_SUMMARY_QUERY_KEY = ["seats", "preview"] as const;

const useSeatSummary = () => {
  return useQuery({
    queryKey: SEAT_SUMMARY_QUERY_KEY,
    queryFn: getSeatSummary,
    staleTime: 5 * 60 * 1000,
  });
};

export default useSeatSummary;
