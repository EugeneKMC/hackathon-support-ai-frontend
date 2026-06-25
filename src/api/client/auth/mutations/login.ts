import clientFetch from "@/api/client/client-fetch";
import { LoginRequest, LoginResponse } from "@/types/auth/auth-types";

const login = async (data: LoginRequest): Promise<LoginResponse> => {
  return await clientFetch<LoginResponse>({
    url: "/auth/login",
    method: "POST",
    data,
  });
};

export default login;
