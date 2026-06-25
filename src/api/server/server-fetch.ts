import fetchApi from "@/api/fetch-api";
import { ServerFetchOptions, FetchApiOptions } from "@/types/fetch";

const serverFetch = async <T>(options?: ServerFetchOptions): Promise<T> => {
  return await fetchApi<T>({ ...options } as FetchApiOptions);
};

export default serverFetch;
