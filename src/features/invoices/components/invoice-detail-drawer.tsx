"use client";

import Drawer from "@/components/ui/drawer";
import DetailRow from "@/components/ui/detail-row";
import StatusBadge from "@/features/dashboard/components/status-badge";
import { invoiceStatusConfig } from "@/features/dashboard/config/badge-styles";
import { formatCurrency, formatDate } from "@/features/dashboard/helpers/format";
import type { Invoice } from "@/types/invoice/invoice-types";

type Props = {
  invoice: Invoice | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const InvoiceDetailDrawer = ({ invoice, open, onOpenChange }: Props) => {
  // TODO: when GET /invoices/:id ships, fetch full detail here by id
  if (!invoice) return null;

  const status = invoiceStatusConfig[invoice.status];

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="Invoice Details">
      <div className="mb-6 space-y-3">
        <p className="text-2xl font-bold tracking-tight text-foreground">
          {formatCurrency(invoice.amount, invoice.currency)}
        </p>
        <StatusBadge label={status.label} tone={status.tone} />
      </div>

      <div>
        <DetailRow label="Invoice Number">{invoice.invoiceNumber}</DetailRow>
        <DetailRow label="Amount">
          {formatCurrency(invoice.amount, invoice.currency)}
        </DetailRow>
        <DetailRow label="Currency">{invoice.currency}</DetailRow>
        <DetailRow label="Status">{status.label}</DetailRow>
        <DetailRow label="Issued Date">
          {formatDate(invoice.issuedDate)}
        </DetailRow>
        <DetailRow label="Due Date">{formatDate(invoice.dueDate)}</DetailRow>
      </div>
    </Drawer>
  );
};

export default InvoiceDetailDrawer;
