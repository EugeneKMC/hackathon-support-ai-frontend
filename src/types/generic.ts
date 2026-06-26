export interface ErrorResponse {
  code: number;
  detail: string;
  instance: string;
  meta: { [key: string]: string }[];
  status: number;
  title: string;
  type: string;
  isTokenRefreshed?: boolean;
  isUnauthorized?: boolean;
}

export interface PaginatedRequestParams {
  pageNumber: number;
  pageSize: number;
}

// Shared params for paginated list endpoints.
// `sort` follows the `field:direction` convention (e.g. "createdAt:desc").
// Omit it to let the backend apply its per-resource date-descending default.
export type ListParams = PaginatedRequestParams & {
  sort?: string;
  search?: string; // free-text query; backend falls back to OpenAI when it can't parse it
};

export interface BaseResponse<T> {
  data: T;
  errors: ErrorResponse[];
  message: string;
  success: boolean;
}

// Present when the backend routed the search query through OpenAI.
export type AiSearchMeta = {
  handledByAi: boolean; // true when OpenAI interpreted the query
  interpretation?: string | null; // human-readable summary of the applied filter, e.g. "Pending invoices issued Mar–Jun 2026"
};

export type PaginatedResponse<T> = BaseResponse<{
  items: T[];
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  pageNumber: number;
  totalCount: number;
  totalPages: number;
  ai?: AiSearchMeta; // present only when the query was AI-interpreted
}>;

export type LookupBaseResponse<T = object> = BaseResponse<
  ({
    key?: number | string;
    id: number;
    name: string;
  } & T)[]
>;
