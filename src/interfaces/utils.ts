export interface StoreData<T, E> {
  data: T | null;
  loading: boolean;
  error: E | null;
}

export type Result<T, E = Error> =
  | { ok: true; data: T }
  | { ok: false; error: E };

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
