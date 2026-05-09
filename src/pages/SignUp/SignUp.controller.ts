import { createSignal } from "solid-js";

export const useSignUpController = () => {
  const [fullName, setFullName] = createSignal("");
  const [email, setEmail] = createSignal("");
  const [password, setPassword] = createSignal("");

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
  };

  return {
    actions: {
      handleSubmit,
      setEmail,
      setFullName,
      setPassword,
    },
    state: {
      email,
      fullName,
      password,
    },
  };
};
