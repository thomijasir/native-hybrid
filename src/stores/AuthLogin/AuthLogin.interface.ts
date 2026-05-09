import type { ApiResponse, StoreData } from "~/interfaces/utils";

export interface AuthLoginStore {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
}

export interface AuthLoginStoreRequest {
  username: string;
  password: string;
  expiresInMins: number;
}

export type AuthLoginStoreResponse = ApiResponse<AuthLoginStore>;

export interface AuthLoginStoreError {
  message: string;
}

export type AuthLoginStoreData = StoreData<AuthLoginStore, AuthLoginStoreError>;
