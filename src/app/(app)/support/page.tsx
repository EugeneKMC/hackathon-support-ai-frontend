import { RiLifebuoyFill } from "react-icons/ri";
import PageHeader from "@/features/navigation/components/page-header";
import SupportChat from "@/features/support/components/support-chat";

export default function SupportPage() {
  return (
    <>
      <PageHeader title="Support" icon={RiLifebuoyFill} />
      <main className="mx-auto h-[calc(100dvh-5rem)] w-full max-w-3xl p-6 md:p-8">
        <div className="h-full">
          <SupportChat />
        </div>
      </main>
    </>
  );
}
