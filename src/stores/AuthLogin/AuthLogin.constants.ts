import type { AuthLoginStoreData } from "./AuthLogin.interface";

export const defaultAuthLogin = {
  data: null,
  loading: false,
  error: null,
} satisfies AuthLoginStoreData;
