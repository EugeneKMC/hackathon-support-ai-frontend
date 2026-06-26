import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { cn } from "@/lib/utils";

type IconTone = "primary" | "destructive";

type Props = {
  label: string;
  icon: IconType;
  children: ReactNode;
  iconTone?: IconTone;
  interactive?: boolean;
};

const iconToneClasses: Record<IconTone, string> = {
  primary: "bg-primary-100 text-primary ring-primary/10",
  destructive: "bg-destructive/10 text-destructive ring-destructive/10",
};

const SummaryCard = ({
  label,
  icon: Icon,
  children,
  iconTone = "primary",
  interactive = false,
}: Props) => {
  return (
    <section
      className={cn(
        "flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition duration-200",
        interactive && "hover:-translate-y-0.5 hover:shadow-md",
      )}
    >
      <div className="mb-4 flex items-center gap-2.5">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset",
            iconToneClasses[iconTone],
          )}
        >
          <Icon className="size-5" aria-hidden />
        </span>
        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-600">
          {label}
        </h3>
      </div>
      {children}
    </section>
  );
};

export default SummaryCard;
