import { RiFileTextFill } from "react-icons/ri";
import LatestInvoiceCard from "@/features/dashboard/components/latest-invoice-card";
import IncomingInvoiceCard from "@/features/dashboard/components/incoming-invoice-card";
import SummaryCard from "@/features/dashboard/components/summary-card";
import Skeleton from "@/components/ui/skeleton";
import type { Invoice } from "@/types/invoice/invoice-types";

type Props = {
  latest: Invoice | null;
  incoming: Invoice | null;
  totalCount?: number;
  isLoading?: boolean;
};

const InvoicesKpiRow = ({ latest, incoming, totalCount, isLoading }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <LatestInvoiceCard invoice={latest} isLoading={isLoading} />
      <IncomingInvoiceCard invoice={incoming} isLoading={isLoading} />
      <SummaryCard label="Total Invoices" icon={RiFileTextFill}>
        {totalCount === undefined ? (
          <Skeleton className="h-8 w-16" />
        ) : (
          <>
            <p className="text-3xl font-semibold tracking-tight text-foreground">
              {totalCount}
            </p>
            <p className="mt-2 text-xs text-foreground-300">
              invoices on record
            </p>
          </>
        )}
      </SummaryCard>
    </div>
  );
};

export default InvoicesKpiRow;
