import type {
  InvoiceStatus,
  ServiceRequestPriority,
  ServiceRequestStatus,
} from "@/features/dashboard/types/dashboard-types";
import type { SeatStatus } from "@/types/seat/seat-types";

export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";

export const badgeToneClasses: Record<BadgeTone, string> = {
  neutral: "bg-secondary text-foreground-200 ring-1 ring-inset ring-border",
  primary: "bg-primary-100 text-primary ring-1 ring-inset ring-primary/15",
  success: "bg-success/10 text-success ring-1 ring-inset ring-success/20",
  warning: "bg-warning/10 text-warning ring-1 ring-inset ring-warning/25",
  danger: "bg-destructive/10 text-destructive ring-1 ring-inset ring-destructive/20",
};

export const invoiceStatusConfig: Record<
  InvoiceStatus,
  { label: string; tone: BadgeTone }
> = {
  paid: { label: "Paid", tone: "success" },
  pending: { label: "Pending", tone: "warning" },
  overdue: { label: "Overdue", tone: "danger" },
};

export const serviceRequestStatusConfig: Record<
  ServiceRequestStatus,
  { label: string; tone: BadgeTone }
> = {
  open: { label: "Open", tone: "primary" },
  in_progress: { label: "In Progress", tone: "warning" },
  resolved: { label: "Resolved", tone: "success" },
  closed: { label: "Closed", tone: "neutral" },
};

export const seatStatusConfig: Record<
  SeatStatus,
  { label: string; tone: BadgeTone }
> = {
  occupied: { label: "Occupied", tone: "primary" },
  vacant: { label: "Vacant", tone: "neutral" },
  reserved: { label: "Reserved", tone: "warning" },
};

export const priorityConfig: Record<
  ServiceRequestPriority,
  { label: string; tone: BadgeTone }
> = {
  low: { label: "Low", tone: "neutral" },
  medium: { label: "Medium", tone: "warning" },
  high: { label: "High", tone: "primary" },
  urgent: { label: "Urgent", tone: "danger" },
};
