"use client";

import { useQuery } from "@tanstack/react-query";
import { getInvoicePreview } from "@/api/client/invoices/fetch/get-invoice-preview";

export const INVOICE_PREVIEW_QUERY_KEY = ["invoices", "preview"] as const;

const useInvoicePreview = () => {
  return useQuery({
    queryKey: INVOICE_PREVIEW_QUERY_KEY,
    queryFn: getInvoicePreview,
    staleTime: 5 * 60 * 1000,
  });
};

export default useInvoicePreview;
