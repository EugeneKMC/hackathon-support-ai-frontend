"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "@/components/ui/sonner";
import login from "@/api/client/auth/mutations/login";
import { LoginResponse } from "@/types/auth/auth-types";
import { ErrorResponse } from "@/types/generic";

type Options = {
  onSuccess?: (data: LoginResponse) => void;
};

const useLogin = (options?: Options) => {
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (err: ErrorResponse) => {
      toast.error(err.detail ?? "Could not sign in");
    },
  });
};

export default useLogin;
