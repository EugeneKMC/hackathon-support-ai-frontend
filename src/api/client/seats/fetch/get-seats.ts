import clientFetch from "@/api/client/client-fetch";
import { type ListParams, type PaginatedResponse } from "@/types/generic";
import type { Seat } from "@/types/seat/seat-types";

export const getSeats = async (
  params: ListParams,
): Promise<PaginatedResponse<Seat>> => {
  return await clientFetch<PaginatedResponse<Seat>>({
    url: "/seats",
    method: "GET",
    params,
  });
};
