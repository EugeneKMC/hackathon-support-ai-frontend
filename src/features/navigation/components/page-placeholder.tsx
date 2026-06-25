import type { IconType } from "react-icons";
import PageHeader from "@/features/navigation/components/page-header";

type Props = {
  title: string;
  icon: IconType;
};

const PagePlaceholder = ({ title, icon }: Props) => {
  return (
    <>
      <PageHeader title={title} icon={icon} />
      <main className="mx-auto w-full max-w-3xl flex-1 p-6 md:p-10">
        <p className="text-sm text-foreground-300">Coming soon.</p>
      </main>
    </>
  );
};

export default PagePlaceholder;
