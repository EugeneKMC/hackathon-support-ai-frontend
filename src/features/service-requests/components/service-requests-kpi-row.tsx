import { RiToolsFill, RiTimeFill } from "react-icons/ri";
import SummaryCard from "@/features/dashboard/components/summary-card";
import StatusBadge from "@/features/dashboard/components/status-badge";
import Skeleton from "@/components/ui/skeleton";
import { serviceRequestStatusConfig } from "@/features/dashboard/config/badge-styles";
import type { ServiceRequest } from "@/types/service-request/service-request-types";

type Props = {
  totalCount?: number;
  latest: ServiceRequest | null;
  isLoading?: boolean;
};

const ServiceRequestsKpiRow = ({ totalCount, latest, isLoading }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <SummaryCard label="Total Requests" icon={RiToolsFill}>
        {totalCount === undefined ? (
          <Skeleton className="h-8 w-16" />
        ) : (
          <>
            <p className="text-3xl font-semibold tracking-tight text-foreground">
              {totalCount}
            </p>
            <p className="mt-2 text-xs text-foreground-300">requests on record</p>
          </>
        )}
      </SummaryCard>
      <SummaryCard label="Latest Request" icon={RiTimeFill}>
        {isLoading ? (
          <>
            <div className="flex items-start justify-between gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="mt-3 h-5 w-40" />
          </>
        ) : !latest ? (
          <p className="text-sm text-foreground-300">No requests yet</p>
        ) : (
          <>
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm text-foreground-200">{latest.reference}</p>
              <StatusBadge
                label={serviceRequestStatusConfig[latest.status].label}
                tone={serviceRequestStatusConfig[latest.status].tone}
                withDot
              />
            </div>
            <p className="mt-3 line-clamp-2 text-sm font-medium text-foreground">
              {latest.subject}
            </p>
          </>
        )}
      </SummaryCard>
    </div>
  );
};

export default ServiceRequestsKpiRow;
