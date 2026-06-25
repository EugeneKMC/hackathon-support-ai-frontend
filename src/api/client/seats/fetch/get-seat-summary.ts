import clientFetch from "@/api/client/client-fetch";
import type { BaseResponse } from "@/types/generic";
import type { SeatSummary } from "@/types/seat/seat-types";

export const getSeatSummary = async (): Promise<BaseResponse<SeatSummary>> => {
  return await clientFetch<BaseResponse<SeatSummary>>({
    url: "/seats/preview",
    method: "GET",
  });
};
