import fetchApi from "@/api/fetch-api";
import { getToken } from "@/lib/auth/token-storage";
import { FetchApiOptions } from "@/types/fetch";

const clientFetch = async <T>(options: FetchApiOptions): Promise<T> => {
  const token = options.token ?? getToken();

  return await fetchApi<T>({ ...options, token });
};

export default clientFetch;
