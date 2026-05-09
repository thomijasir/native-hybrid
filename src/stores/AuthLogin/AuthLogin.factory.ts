import type { AuthLoginStore } from "./AuthLogin.interface";

type AuthUserFactoryResponse = Partial<AuthLoginStore> | null | undefined;

// Map untrusted API data into a safe frontend model before storing it.
export const authUserFactory = (
  response: AuthUserFactoryResponse,
): AuthLoginStore => {
  return {
    id: response?.id ?? "",
    firstName: response?.firstName ?? "",
    lastName: response?.lastName ?? "",
    age: response?.age ?? 0,
  };
};
