import { RiBillLine } from "react-icons/ri";
import SummaryCard from "@/features/dashboard/components/summary-card";
import StatusBadge from "@/features/dashboard/components/status-badge";
import Skeleton from "@/components/ui/skeleton";
import { invoiceStatusConfig } from "@/features/dashboard/config/badge-styles";
import { formatCurrency, formatDate } from "@/features/dashboard/helpers/format";
import type { Invoice } from "@/features/dashboard/types/dashboard-types";

type Props = {
  invoice: Invoice | null;
  isLoading?: boolean;
};

const LatestInvoiceCard = ({ invoice, isLoading }: Props) => {
  if (isLoading) {
    return (
      <SummaryCard label="Latest Invoice" icon={RiBillLine}>
        <div className="flex items-start justify-between gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="mt-3 h-8 w-32" />
        <Skeleton className="mt-2 h-3 w-24" />
      </SummaryCard>
    );
  }

  if (!invoice) {
    return (
      <SummaryCard label="Latest Invoice" icon={RiBillLine}>
        <p className="text-sm text-foreground-300">No invoices yet</p>
      </SummaryCard>
    );
  }

  const status = invoiceStatusConfig[invoice.status];
  const isOverdue = invoice.status === "overdue";

  return (
    <SummaryCard
      label="Latest Invoice"
      icon={RiBillLine}
      iconTone={isOverdue ? "destructive" : "primary"}
      interactive
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-foreground-200">
          {invoice.invoiceNumber}
        </p>
        <StatusBadge label={status.label} tone={status.tone} withDot />
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
        {formatCurrency(invoice.amount, invoice.currency)}
      </p>
      <p className="mt-2 text-xs text-foreground-300">
        Issued {formatDate(invoice.issuedDate)}
      </p>
    </SummaryCard>
  );
};

export default LatestInvoiceCard;
