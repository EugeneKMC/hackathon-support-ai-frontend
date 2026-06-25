// Canonical domain types now live under `src/types/<resource>/`.
// This file is a thin re-export so existing dashboard imports keep working.
export type {
  InvoiceStatus,
  Invoice,
  InvoicePreview,
} from "@/types/invoice/invoice-types";

export type { SeatStatus, SeatSummary, Seat } from "@/types/seat/seat-types";

export type {
  ServiceRequestStatus,
  ServiceRequestPriority,
  ServiceRequest,
} from "@/types/service-request/service-request-types";
