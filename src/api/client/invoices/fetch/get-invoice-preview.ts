import clientFetch from "@/api/client/client-fetch";
import type { BaseResponse } from "@/types/generic";
import type { InvoicePreview } from "@/types/invoice/invoice-types";

export const getInvoicePreview = async (): Promise<
  BaseResponse<InvoicePreview>
> => {
  return await clientFetch<BaseResponse<InvoicePreview>>({
    url: "/invoices/preview",
    method: "GET",
  });
};
