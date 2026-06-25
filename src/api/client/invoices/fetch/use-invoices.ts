"use client";

import { useQuery } from "@tanstack/react-query";
import { getInvoices } from "@/api/client/invoices/fetch/get-invoices";
import type { ListParams } from "@/types/generic";

export const INVOICES_LIST_QUERY_KEY = (params: ListParams) =>
  ["invoices", "list", params] as const;

const useInvoices = (params: ListParams) => {
  return useQuery({
    queryKey: INVOICES_LIST_QUERY_KEY(params),
    queryFn: () => getInvoices(params),
    staleTime: 5 * 60 * 1000,
  });
};

export default useInvoices;
