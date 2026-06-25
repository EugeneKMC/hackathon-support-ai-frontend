import { FetchApiOptions, FetchHeaders } from "@/types/fetch";
import { ErrorResponse } from "@/types/generic";

const fetchApi = async <T>(options: FetchApiOptions): Promise<T> => {
  const baseURL = options.baseURL || process.env.NEXT_PUBLIC_API_BASE_URL;

  let queryString = "";

  if (options.params) {
    const searchParamsObj = options.params;
    const queryParts: string[] = [];

    Object.keys(searchParamsObj).forEach((key) => {
      if (!searchParamsObj[key] && searchParamsObj[key] !== 0) {
        // Skip null/undefined values
      } else if (Array.isArray(searchParamsObj[key])) {
        const arrayValue = searchParamsObj[key].join(",");
        queryParts.push(`${encodeURIComponent(key)}=${arrayValue}`);
      } else {
        queryParts.push(
          `${encodeURIComponent(key)}=${encodeURIComponent(
            searchParamsObj[key].toString(),
          )}`,
        );
      }
    });

    if (queryParts.length > 0) {
      queryString = queryParts.join("&");
    }
  }

  const headers: FetchHeaders = {
    ...options.headers,
    charset: "utf-8",
    "Content-Type": "application/json",
  };

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  if (options.data) {
    options.body = JSON.stringify(options.data);
  }

  const url = `${baseURL}${options.url}${queryString ? `?${queryString}` : ""}`;

  const response = await fetch(url, {
    ...options,
    headers,
    cache: options.cache || "default",
  });

  if (!response.ok) {
    const errorData = await response.text();

    const fallback: ErrorResponse = {
      code: response.status,
      detail: "Something went wrong",
      instance: "",
      meta: [],
      status: response.status,
      title: "Server Error",
      type: "",
    };

    try {
      const parsed = JSON.parse(errorData);

      // Backend contract: { error: { message, statusCode } }
      if (parsed?.error?.message) {
        const status = parsed.error.statusCode ?? response.status;
        return Promise.reject({
          ...fallback,
          code: status,
          status,
          detail: parsed.error.message,
          title: "Error",
        } as ErrorResponse);
      }

      return Promise.reject(parsed as ErrorResponse);
    } catch {
      return Promise.reject(fallback);
    }
  }

  return await response.json();
};

export default fetchApi;
