import type { ReactNode } from "react";

type Props = {
  label: string;
  children: ReactNode;
};

const DetailRow = ({ label, children }: Props) => {
  return (
    <div className="flex flex-col gap-1 border-b border-border py-3 last:border-0">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-600">
        {label}
      </span>
      <span className="text-sm text-foreground">{children}</span>
    </div>
  );
};

export default DetailRow;
