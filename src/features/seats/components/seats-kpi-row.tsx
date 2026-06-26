import { RiUserFollowFill, RiPieChartFill } from "react-icons/ri";
import AvailableSeatsCard from "@/features/dashboard/components/available-seats-card";
import SummaryCard from "@/features/dashboard/components/summary-card";
import Skeleton from "@/components/ui/skeleton";
import type { SeatSummary } from "@/types/seat/seat-types";

type Props = {
  summary: SeatSummary | null;
  isLoading?: boolean;
};

const SeatsKpiRow = ({ summary, isLoading }: Props) => {
  const utilization =
    summary && summary.total > 0
      ? Math.round((summary.used / summary.total) * 100)
      : 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <AvailableSeatsCard seats={summary} isLoading={isLoading} />
      <SummaryCard label="Occupied" icon={RiUserFollowFill}>
        {isLoading || !summary ? (
          <Skeleton className="h-9 w-16" />
        ) : (
          <>
            <p className="text-3xl font-semibold tracking-tight text-foreground">
              {summary.used}
            </p>
            <p className="mt-2 text-xs text-foreground-300">seats occupied</p>
          </>
        )}
      </SummaryCard>
      <SummaryCard label="Utilization" icon={RiPieChartFill}>
        {isLoading || !summary ? (
          <>
            <Skeleton className="h-9 w-20" />
            <Skeleton className="mt-4 h-1.5 w-full rounded-full" />
          </>
        ) : (
          <>
            <p className="text-3xl font-semibold tracking-tight text-foreground">
              {utilization}%
            </p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
                style={{ width: `${utilization}%` }}
              />
            </div>
          </>
        )}
      </SummaryCard>
    </div>
  );
};

export default SeatsKpiRow;
