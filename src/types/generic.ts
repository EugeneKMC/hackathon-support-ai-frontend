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
};

export interface BaseResponse<T> {
  data: T;
  errors: ErrorResponse[];
  message: string;
  success: boolean;
}

export type PaginatedResponse<T> = BaseResponse<{
  items: T[];
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  pageNumber: number;
  totalCount: number;
  totalPages: number;
}>;

export type LookupBaseResponse<T = object> = BaseResponse<
  ({
    key?: number | string;
    id: number;
    name: string;
  } & T)[]
>;
