import DetailRow from "@/components/ui/detail-row";
import StatusBadge from "@/features/dashboard/components/status-badge";
import { invoiceStatusConfig } from "@/features/dashboard/config/badge-styles";
import { formatCurrency, formatDate } from "@/features/dashboard/helpers/format";
import type { Invoice } from "@/types/invoice/invoice-types";

type Props = {
  invoice: Invoice;
};

const InvoiceMessageCard = ({ invoice }: Props) => {
  const status = invoiceStatusConfig[invoice.status];

  return (
    <div className="rounded-lg border border-border bg-paper-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-2xl font-semibold tracking-tight text-foreground">
          {formatCurrency(invoice.amount, invoice.currency)}
        </p>
        <StatusBadge label={status.label} tone={status.tone} />
      </div>

      <div className="mt-3">
        <DetailRow label="Invoice Number">{invoice.invoiceNumber}</DetailRow>
        <DetailRow label="Date Issued">{formatDate(invoice.issuedDate)}</DetailRow>
        <DetailRow label="Due Date">{formatDate(invoice.dueDate)}</DetailRow>
      </div>
    </div>
  );
};

export default InvoiceMessageCard;
