export type InvoiceStatus = "paid" | "pending" | "overdue";

export type Invoice = {
  id: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  issuedDate: string;
  dueDate: string;
};

// Dashboard preview payload: the most recent invoice + the next one due.
export type InvoicePreview = {
  latest: Invoice | null;
  incoming: Invoice | null;
};
