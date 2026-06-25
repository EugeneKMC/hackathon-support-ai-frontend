import type { ReactNode } from "react";
import type { IconType } from "react-icons";

type Props = {
  title: string;
  icon: IconType;
  action?: ReactNode;
};

const PageHeader = ({ title, icon: Icon, action }: Props) => {
  return (
    <header className="fixed inset-x-0 left-64 top-0 z-20 flex h-20 items-center justify-between border-b border-border bg-card px-8">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
        <h1 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h1>
      </div>

      {action ? <div className="flex items-center gap-2">{action}</div> : null}
    </header>
  );
};

export default PageHeader;
