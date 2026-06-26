import { RiInboxLine, RiToolsFill } from "react-icons/ri";
import StatusBadge from "@/features/dashboard/components/status-badge";
import Skeleton from "@/components/ui/skeleton";
import {
  priorityConfig,
  serviceRequestStatusConfig,
} from "@/features/dashboard/config/badge-styles";
import { formatDate } from "@/features/dashboard/helpers/format";
import type { ServiceRequest } from "@/features/dashboard/types/dashboard-types";

type Props = {
  requests: ServiceRequest[];
  isLoading?: boolean;
};

const columnHeaders = [
  "Reference",
  "Subject",
  "Category",
  "Priority",
  "Status",
  "Date Created",
];

const skeletonRows = Array.from({ length: 10 });

const ServiceRequestsTable = ({ requests, isLoading }: Props) => {
  const showEmpty = !isLoading && requests.length === 0;

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center gap-2.5 border-b border-border px-6 py-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary ring-1 ring-inset ring-primary/10">
          <RiToolsFill className="size-5" aria-hidden />
        </span>
        <h2 className="text-xs font-bold uppercase tracking-wide text-gray-600">
          Latest Service Requests
        </h2>
      </div>

      {showEmpty ? (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-secondary text-foreground-300 ring-1 ring-inset ring-border">
            <RiInboxLine className="size-5" aria-hidden />
          </span>
          <p className="text-sm font-semibold text-foreground">
            No service requests yet
          </p>
          <p className="mt-1 text-xs text-foreground-300">
            New requests from your team will show up here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {columnHeaders.map((header) => (
                  <th
                    key={header}
                    className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-foreground-200"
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
                        <Skeleton className="h-4 w-48" />
                      </td>
                      <td className="px-6 py-4">
                        <Skeleton className="h-4 w-24" />
                      </td>
                      <td className="px-6 py-4">
                        <Skeleton className="h-5 w-16 rounded-full" />
                      </td>
                      <td className="px-6 py-4">
                        <Skeleton className="h-5 w-16 rounded-full" />
                      </td>
                      <td className="px-6 py-4">
                        <Skeleton className="h-4 w-24" />
                      </td>
                    </tr>
                  ))
                : requests.map((request) => {
                    const status = serviceRequestStatusConfig[request.status];
                    const priority = priorityConfig[request.priority];

                    return (
                      <tr
                        key={request.id}
                        className="border-b border-border transition-colors last:border-0 hover:bg-muted/60"
                      >
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-foreground">
                          {request.reference}
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">
                          {request.subject}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-foreground-200">
                          {request.category}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <StatusBadge
                            label={priority.label}
                            tone={priority.tone}
                            withDot
                          />
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <StatusBadge
                            label={status.label}
                            tone={status.tone}
                            withDot
                          />
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-foreground-300">
                          {formatDate(request.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ServiceRequestsTable;
