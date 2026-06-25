"use client";

import Drawer from "@/components/ui/drawer";
import DetailRow from "@/components/ui/detail-row";
import StatusBadge from "@/features/dashboard/components/status-badge";
import {
  priorityConfig,
  serviceRequestStatusConfig,
} from "@/features/dashboard/config/badge-styles";
import { formatDate } from "@/features/dashboard/helpers/format";
import type { ServiceRequest } from "@/types/service-request/service-request-types";

type Props = {
  request: ServiceRequest | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const ServiceRequestDetailDrawer = ({ request, open, onOpenChange }: Props) => {
  // TODO: when GET /service-requests/:id ships, fetch full detail here by id
  if (!request) return null;

  const status = serviceRequestStatusConfig[request.status];
  const priority = priorityConfig[request.priority];

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="Service Request">
      <div className="mb-6 space-y-3">
        <p className="text-xl font-bold tracking-tight text-foreground">
          {request.subject}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge label={status.label} tone={status.tone} />
          <StatusBadge label={priority.label} tone={priority.tone} />
        </div>
      </div>

      <div>
        <DetailRow label="Reference">{request.reference}</DetailRow>
        <DetailRow label="Subject">{request.subject}</DetailRow>
        <DetailRow label="Category">{request.category}</DetailRow>
        <DetailRow label="Priority">{priority.label}</DetailRow>
        <DetailRow label="Status">{status.label}</DetailRow>
        <DetailRow label="Date Created">
          {formatDate(request.createdAt)}
        </DetailRow>
      </div>
    </Drawer>
  );
};

export default ServiceRequestDetailDrawer;
