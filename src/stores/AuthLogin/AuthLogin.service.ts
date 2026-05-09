import type {
  AuthLoginStoreRequest,
  AuthLoginStoreResponse,
} from "./AuthLogin.interface";

export const loginService = (
  payload: AuthLoginStoreRequest,
): Promise<AuthLoginStoreResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          id: "82723",
          firstName: payload.username || "Yanto",
          lastName: "Suryanto",
          age: 18,
        },
        message: "Login successful",
        success: true,
      });
    }, 1000);
  });
};
