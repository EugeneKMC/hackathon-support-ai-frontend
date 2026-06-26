import { cn } from "@/lib/utils";
import { badgeToneClasses, type BadgeTone } from "@/features/dashboard/config/badge-styles";

type Props = {
  label: string;
  tone: BadgeTone;
  withDot?: boolean;
  className?: string;
};

const StatusBadge = ({ label, tone, withDot, className }: Props) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        badgeToneClasses[tone],
        className,
      )}
    >
      {withDot ? (
        <span className="size-1.5 rounded-full bg-current opacity-80" aria-hidden />
      ) : null}
      {label}
    </span>
  );
};

export default StatusBadge;
