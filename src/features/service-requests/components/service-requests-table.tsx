import { RiInboxLine, RiArrowRightSLine } from "react-icons/ri";
import StatusBadge from "@/features/dashboard/components/status-badge";
import Skeleton from "@/components/ui/skeleton";
import {
  priorityConfig,
  serviceRequestStatusConfig,
} from "@/features/dashboard/config/badge-styles";
import { formatDate } from "@/features/dashboard/helpers/format";
import type { ServiceRequest } from "@/types/service-request/service-request-types";

type Props = {
  items: ServiceRequest[];
  isLoading?: boolean;
  onRowClick: (request: ServiceRequest) => void;
};

const columnHeaders = [
  "Reference",
  "Subject",
  "Category",
  "Priority",
  "Status",
  "Date Created",
];

const skeletonRows = Array.from({ length: 15 });

const ServiceRequestsTable = ({ items, isLoading, onRowClick }: Props) => {
  const showEmpty = !isLoading && items.length === 0;

  if (showEmpty) {
    return (
      <section className="rounded-2xl border border-border bg-card shadow-sm">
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
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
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
              <th className="w-10 px-6 py-3.5" aria-hidden />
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
                    <td className="px-6 py-4">
                      <Skeleton className="size-4 rounded-md" />
                    </td>
                  </tr>
                ))
              : items.map((request) => {
                  const status = serviceRequestStatusConfig[request.status];
                  const priority = priorityConfig[request.priority];

                  return (
                    <tr
                      key={request.id}
                      onClick={() => onRowClick(request)}
                      className="group cursor-pointer border-b border-border transition-colors last:border-0 hover:bg-muted/60"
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
                      <td className="px-6 py-4 text-right">
                        <RiArrowRightSLine
                          className="ml-auto size-4 text-foreground-300 transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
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

export default ServiceRequestsTable;
