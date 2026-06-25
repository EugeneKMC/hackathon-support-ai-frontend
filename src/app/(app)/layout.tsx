import type { PropsWithChildren } from "react";
import AuthGate from "@/features/auth/components/auth-gate";
import Sidebar from "@/features/navigation/components/sidebar";

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <AuthGate>
      <Sidebar />
      <div className="min-h-dvh bg-paper-50 pl-64 pt-20">{children}</div>
    </AuthGate>
  );
}
