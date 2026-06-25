import { ErrorResponse } from "@/types/generic";

export type FetchApiOptions = RequestInit & {
  baseURL?: string;
  url: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params?: Record<string, any>;
  data?: object;
  cache?: RequestCache;
  token?: string;
};

export type FetchHeaders = HeadersInit & {
  Authorization?: string;
};

export type ServerFetchOptions = FetchApiOptions & {
  onError?: (error: ErrorResponse) => void;
  cache?: RequestCache;
};
