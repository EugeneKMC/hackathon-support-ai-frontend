export type SeatStatus = "occupied" | "vacant" | "reserved";

// Dashboard preview payload: aggregate seat counts.
export type SeatSummary = {
  used: number;
  total: number;
};

// Full-list seat row.
export type Seat = {
  id: string;
  seatNumber: string;
  assignedTo: string | null;
  status: SeatStatus;
  assignedDate: string | null;
};
