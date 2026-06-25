import { RiInboxLine } from "react-icons/ri";
import StatusBadge from "@/features/dashboard/components/status-badge";
import Skeleton from "@/components/ui/skeleton";
import { seatStatusConfig } from "@/features/dashboard/config/badge-styles";
import { formatDate } from "@/features/dashboard/helpers/format";
import type { Seat } from "@/types/seat/seat-types";

type Props = {
  items: Seat[];
  isLoading?: boolean;
  onRowClick: (seat: Seat) => void;
};

const columnHeaders = ["Seat #", "Assigned To", "Status", "Assigned Date"];

const skeletonRows = Array.from({ length: 15 });

const SeatsTable = ({ items, isLoading, onRowClick }: Props) => {
  const showEmpty = !isLoading && items.length === 0;

  if (showEmpty) {
    return (
      <section className="rounded-xl border border-border bg-card">
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <span className="mb-3 flex size-10 items-center justify-center rounded-lg bg-secondary text-foreground-300">
            <RiInboxLine className="size-5" aria-hidden />
          </span>
          <p className="text-sm font-medium text-foreground">No seats yet</p>
          <p className="mt-1 text-xs text-foreground-300">
            Seats assigned to your account will show up here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-gray-100">
              {columnHeaders.map((header) => (
                <th
                  key={header}
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-foreground-200"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading
              ? skeletonRows.map((_, index) => (
                  <tr
                    key={index}
                    className="border-b border-border last:border-0"
                  >
                    <td className="px-6 py-4">
                      <Skeleton className="h-4 w-20" />
                    </td>
                    <td className="px-6 py-4">
                      <Skeleton className="h-4 w-32" />
                    </td>
                    <td className="px-6 py-4">
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </td>
                    <td className="px-6 py-4">
                      <Skeleton className="h-4 w-24" />
                    </td>
                  </tr>
                ))
              : items.map((seat) => {
                  const status = seatStatusConfig[seat.status];

                  return (
                    <tr
                      key={seat.id}
                      onClick={() => onRowClick(seat)}
                      className="cursor-pointer border-b border-border last:border-0 hover:bg-muted"
                    >
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-foreground">
                        {seat.seatNumber}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-foreground-200">
                        {seat.assignedTo ?? "—"}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <StatusBadge label={status.label} tone={status.tone} />
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-foreground-300">
                        {seat.assignedDate ? formatDate(seat.assignedDate) : "—"}
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default SeatsTable;
