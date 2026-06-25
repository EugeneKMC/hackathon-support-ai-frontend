import type { ReactNode } from "react";
import type { IconType } from "react-icons";

type Props = {
  label: string;
  icon: IconType;
  children: ReactNode;
};

const SummaryCard = ({ label, icon: Icon, children }: Props) => {
  return (
    <section className="flex flex-col rounded-xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary">
          <Icon className="size-4" aria-hidden />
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
