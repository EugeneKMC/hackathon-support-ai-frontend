import clientFetch from "@/api/client/client-fetch";
import { type ListParams, type PaginatedResponse } from "@/types/generic";
import type { ServiceRequest } from "@/types/service-request/service-request-types";

export const getServiceRequests = async (
  params: ListParams,
): Promise<PaginatedResponse<ServiceRequest>> => {
  return await clientFetch<PaginatedResponse<ServiceRequest>>({
    url: "/service-requests",
    method: "GET",
    params,
  });
};
