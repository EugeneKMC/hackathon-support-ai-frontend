"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginForm from "@/features/auth/components/login-form";
import { useAuth } from "@/features/auth/context/auth-provider";
import { ROUTES } from "@/config/routes";

export default function LoginPage() {
  const { status } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace(ROUTES.dashboard);
    }
  }, [status, router]);

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Sign in
          </h1>
          <p className="text-sm text-foreground-300">
            Hackathon Support AI — sign in to your account.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
