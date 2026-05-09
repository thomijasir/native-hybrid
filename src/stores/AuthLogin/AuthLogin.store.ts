import { createStore } from "solid-js/store";
import type { Result } from "~/interfaces/utils";
import { defaultAuthLogin } from "./AuthLogin.constants";
import { authUserFactory } from "./AuthLogin.factory";
import type {
  AuthLoginStore,
  AuthLoginStoreData,
  AuthLoginStoreError,
  AuthLoginStoreRequest,
} from "./AuthLogin.interface";
import { loginService } from "./AuthLogin.service";

const [authLogin, setAuthLogin] =
  createStore<AuthLoginStoreData>(defaultAuthLogin);

export const useAuthLoginStore = () => {
  const login = async (
    payload: AuthLoginStoreRequest,
  ): Promise<Result<AuthLoginStore, AuthLoginStoreError>> => {
    setAuthLogin("loading", true);
    setAuthLogin("error", null);

    try {
      const response = await loginService(payload);
      const result = authUserFactory(response.data);
      setAuthLogin("data", result);
      return { ok: true, data: result };
    } catch {
      const error = { message: "something went wrong" };
      setAuthLogin("error", error);
      return { ok: false, error };
    } finally {
      setAuthLogin("loading", false);
    }
  };

  return {
    values: {
      authLogin,
    },
    actions: {
      login,
    },
  };
};
