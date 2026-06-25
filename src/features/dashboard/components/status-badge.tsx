import { cn } from "@/lib/utils";
import { badgeToneClasses, type BadgeTone } from "@/features/dashboard/config/badge-styles";

type Props = {
  label: string;
  tone: BadgeTone;
  className?: string;
};

const StatusBadge = ({ label, tone, className }: Props) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        badgeToneClasses[tone],
        className,
      )}
    >
      {label}
    </span>
  );
};

export default StatusBadge;
