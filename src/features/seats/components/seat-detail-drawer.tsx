"use client";

import Drawer from "@/components/ui/drawer";
import DetailRow from "@/components/ui/detail-row";
import StatusBadge from "@/features/dashboard/components/status-badge";
import { seatStatusConfig } from "@/features/dashboard/config/badge-styles";
import { formatDate } from "@/features/dashboard/helpers/format";
import type { Seat } from "@/types/seat/seat-types";

type Props = {
  seat: Seat | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const SeatDetailDrawer = ({ seat, open, onOpenChange }: Props) => {
  // TODO: when GET /seats/:id ships, fetch full detail here by id
  if (!seat) return null;

  const status = seatStatusConfig[seat.status];

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="Seat Details">
      <div className="mb-6 space-y-3">
        <p className="text-2xl font-bold tracking-tight text-foreground">
          {seat.seatNumber}
        </p>
        <StatusBadge label={status.label} tone={status.tone} />
      </div>

      <div>
        <DetailRow label="Seat Number">{seat.seatNumber}</DetailRow>
        <DetailRow label="Assigned To">{seat.assignedTo ?? "—"}</DetailRow>
        <DetailRow label="Status">{status.label}</DetailRow>
        <DetailRow label="Assigned Date">
          {seat.assignedDate ? formatDate(seat.assignedDate) : "—"}
        </DetailRow>
      </div>
    </Drawer>
  );
};

export default SeatDetailDrawer;
