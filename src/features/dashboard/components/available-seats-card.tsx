import { RiTeamLine } from "react-icons/ri";
import SummaryCard from "@/features/dashboard/components/summary-card";
import Skeleton from "@/components/ui/skeleton";
import type { SeatSummary } from "@/features/dashboard/types/dashboard-types";

type Props = {
  seats: SeatSummary | null;
  isLoading?: boolean;
};

const AvailableSeatsCard = ({ seats, isLoading }: Props) => {
  if (isLoading) {
    return (
      <SummaryCard label="Available Seats" icon={RiTeamLine}>
        <Skeleton className="h-8 w-24" />
        <Skeleton className="mt-3 h-1.5 w-full rounded-full" />
        <Skeleton className="mt-3 h-3 w-32" />
      </SummaryCard>
    );
  }

  if (!seats) {
    return (
      <SummaryCard label="Available Seats" icon={RiTeamLine}>
        <p className="text-sm text-foreground-300">No seat data yet</p>
      </SummaryCard>
    );
  }

  const available = Math.max(seats.total - seats.used, 0);
  const usedPercent = seats.total > 0 ? (seats.used / seats.total) * 100 : 0;

  return (
    <SummaryCard label="Available Seats" icon={RiTeamLine} interactive>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-semibold tracking-tight text-foreground">
          {seats.used} / {seats.total}
        </p>
        <p className="text-xs text-foreground-300">seats in use</p>
      </div>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
          style={{ width: `${usedPercent}%` }}
        />
      </div>
      <p className="mt-3 text-xs text-foreground-200">
        <span className="font-semibold text-primary">{available}</span> seats
        available
      </p>
    </SummaryCard>
  );
};

export default AvailableSeatsCard;
