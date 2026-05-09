import { createSignal } from "solid-js";
import { useAuthLoginStore } from "~/stores";

export const useLoginController = () => {
  const [email, setEmail] = createSignal("");
  const [password, setPassword] = createSignal("");
  const { actions: authLoginActions, values: authLoginValues } =
    useAuthLoginStore();

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    const result = await authLoginActions.login({
      username: email(),
      password: password(),
      expiresInMins: 30,
    });

    if (result.ok) {
      console.log("Login success", result.data);
    }
  };

  return {
    actions: {
      handleSubmit,
      setEmail,
      setPassword,
    },
    state: {
      authLogin: authLoginValues.authLogin,
      email,
      password,
    },
  };
};
