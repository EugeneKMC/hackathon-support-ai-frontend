"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { clearToken, getToken, setToken } from "@/lib/auth/token-storage";
import useGetMe, { ME_QUERY_KEY } from "@/api/client/auth/fetch/use-get-me";
import { AuthClient, AuthUser, LoginResponse } from "@/types/auth/auth-types";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthContextValue = {
  status: AuthStatus;
  user?: AuthUser;
  client?: AuthClient;
  login: (data: LoginResponse) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const AuthProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();
  const [hydrated, setHydrated] = useState(false);
  const [hasToken, setHasToken] = useState(false);

  // Token lives in localStorage (client-only) — read it after mount.
  useEffect(() => {
    setHasToken(!!getToken());
    setHydrated(true);
  }, []);

  const meQuery = useGetMe(hydrated && hasToken);

  // Invalid/expired token → /me returns 401. Clear it and drop to login.
  useEffect(() => {
    if (meQuery.isError) {
      clearToken();
      setHasToken(false);
      queryClient.removeQueries({ queryKey: ME_QUERY_KEY });
    }
  }, [meQuery.isError, queryClient]);

  const login = useCallback(
    (data: LoginResponse) => {
      setToken(data.token);
      setHasToken(true);
      // Seed the cache so we don't round-trip /me right after login.
      queryClient.setQueryData(ME_QUERY_KEY, {
        user: data.user,
        client: data.client,
      });
    },
    [queryClient],
  );

  const logout = useCallback(() => {
    clearToken();
    setHasToken(false);
    queryClient.clear();
  }, [queryClient]);

  let status: AuthStatus = "loading";
  if (!hydrated) status = "loading";
  else if (!hasToken) status = "unauthenticated";
  else if (meQuery.isSuccess) status = "authenticated";
  else if (meQuery.isError) status = "unauthenticated";

  return (
    <AuthContext.Provider
      value={{
        status,
        user: meQuery.data?.user,
        client: meQuery.data?.client,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
