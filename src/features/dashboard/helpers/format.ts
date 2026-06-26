export const formatCurrency = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const daysUntil = (iso: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(iso);
  target.setHours(0, 0, 0, 0);
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
};

export const dueHint = (iso: string) => {
  const days = daysUntil(iso);
  if (days === 0) return "due today";
  if (days > 0) return `in ${days} ${days === 1 ? "day" : "days"}`;
  const overdue = Math.abs(days);
  return `${overdue} ${overdue === 1 ? "day" : "days"} overdue`;
};
