"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Form from "@/components/ui/form";
import FormInput from "@/components/ui/form/input";
import { Button } from "@/components/ui/button";
import useLogin from "@/api/client/auth/mutations/use-login";
import { useAuth } from "@/features/auth/context/auth-provider";
import { ROUTES } from "@/config/routes";
import {
  loginFormSchema,
  LoginFormSchema,
} from "@/features/auth/schemas/login-form-schema";

const LoginForm = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [isRedirecting, setIsRedirecting] = useState(false);

  const { mutate: submitLogin, isPending } = useLogin({
    onSuccess: (data) => {
      login(data);
      setIsRedirecting(true);
      router.replace(ROUTES.dashboard);
    },
  });

  const form = useForm<LoginFormSchema>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormSchema) => {
    submitLogin(data);
  };

  return (
    <Form
      formReturn={form}
      name="login-form"
      onSubmit={onSubmit}
      className="space-y-6"
    >
      <FormInput
        id="email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        required
      />
      <FormInput
        id="password"
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        required
      />
      <Button
        type="submit"
        size="lg"
        className="w-full font-semibold"
        isLoading={isPending || isRedirecting}
      >
        Sign in
      </Button>
    </Form>
  );
};

export default LoginForm;
