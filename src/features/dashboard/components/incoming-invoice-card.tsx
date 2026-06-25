import { RiCalendarScheduleLine } from "react-icons/ri";
import SummaryCard from "@/features/dashboard/components/summary-card";
import Skeleton from "@/components/ui/skeleton";
import { formatCurrency, formatDate, daysUntil } from "@/features/dashboard/helpers/format";
import type { Invoice } from "@/features/dashboard/types/dashboard-types";

type Props = {
  invoice: Invoice | null;
  isLoading?: boolean;
};

const IncomingInvoiceCard = ({ invoice, isLoading }: Props) => {
  if (isLoading) {
    return (
      <SummaryCard label="Incoming Invoice" icon={RiCalendarScheduleLine}>
        <Skeleton className="h-8 w-32" />
        <Skeleton className="mt-2 h-3 w-24" />
        <Skeleton className="mt-3 h-5 w-24 rounded-full" />
      </SummaryCard>
    );
  }

  if (!invoice) {
    return (
      <SummaryCard label="Incoming Invoice" icon={RiCalendarScheduleLine}>
        <p className="text-sm text-foreground-300">No upcoming invoice</p>
      </SummaryCard>
    );
  }

  const days = daysUntil(invoice.dueDate);
  const dueLabel =
    days > 0 ? `Due in ${days} days` : days === 0 ? "Due today" : "Overdue";

  return (
    <SummaryCard label="Incoming Invoice" icon={RiCalendarScheduleLine}>
      <p className="text-2xl font-semibold tracking-tight text-foreground">
        {formatCurrency(invoice.amount, invoice.currency)}
      </p>
      <p className="mt-2 text-xs text-foreground-300">
        Due {formatDate(invoice.dueDate)}
      </p>
      <p className="mt-3 inline-flex w-fit items-center rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary">
        {dueLabel}
      </p>
    </SummaryCard>
  );
};

export default IncomingInvoiceCard;
