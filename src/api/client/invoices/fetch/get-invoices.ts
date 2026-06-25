import clientFetch from "@/api/client/client-fetch";
import { type ListParams, type PaginatedResponse } from "@/types/generic";
import type { Invoice } from "@/types/invoice/invoice-types";

export const getInvoices = async (
  params: ListParams,
): Promise<PaginatedResponse<Invoice>> => {
  return await clientFetch<PaginatedResponse<Invoice>>({
    url: "/invoices",
    method: "GET",
    params,
  });
};
