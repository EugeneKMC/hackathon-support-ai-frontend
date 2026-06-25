export type ServiceRequestStatus =
  | "open"
  | "in_progress"
  | "resolved"
  | "closed";

export type ServiceRequestPriority = "low" | "medium" | "high" | "urgent";

export type ServiceRequest = {
  id: string;
  reference: string;
  subject: string;
  // Plain string: backend owns the category taxonomy; the UI renders it as text.
  category: string;
  priority: ServiceRequestPriority;
  status: ServiceRequestStatus;
  createdAt: string;
};
