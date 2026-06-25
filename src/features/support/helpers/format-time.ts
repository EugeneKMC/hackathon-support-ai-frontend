// Short clock label (e.g. "10:42 AM") for newly composed messages.
export const formatClock = (date: Date) =>
  date.toLocaleTimeString("en-PH", {
    hour: "numeric",
    minute: "2-digit",
  });
