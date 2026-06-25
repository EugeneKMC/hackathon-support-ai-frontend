"use client";

import { useEffect, type PropsWithChildren } from "react";
import { useRouter } from "next/navigation";
import { LuLoaderCircle } from "react-icons/lu";
import { useAuth } from "@/features/auth/context/auth-provider";
import { ROUTES } from "@/config/routes";

const AuthGate = ({ children }: PropsWithChildren) => {
  const { status } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(ROUTES.login);
    }
  }, [status, router]);

  if (status !== "authenticated") {
    return (
      <div className="flex flex-1 items-center justify-center">
        <LuLoaderCircle className="size-6 animate-spin text-foreground-300" />
      </div>
    );
  }

  return <>{children}</>;
};

export default AuthGate;
