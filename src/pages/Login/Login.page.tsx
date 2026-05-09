import { Show, type Component } from "solid-js";
import { NativeLink } from "~/lib";
import { useLoginController as useController } from "./Login.controller";
import { SafeAreaLayout } from "~/layouts";

export const LoginPage: Component = () => {
  const { actions, state } = useController();

  return (
    <SafeAreaLayout
      class="bg-[#f5f7fa] text-[#111827]"
      contentClass="safe-area-pt flex w-full flex-col px-5 pb-6">
      <header class="mb-10 flex items-center justify-between">
        <NativeLink href="/" class="grid gap-0.5">
          <span class="text-[11px] font-semibold uppercase text-[#697586]">
            UOB
          </span>
          <span class="text-[18px] font-bold leading-none text-[#071c33]">
            Private Bank
          </span>
        </NativeLink>
        <NativeLink
          href="/signup"
          class="inline-flex h-10 items-center justify-center rounded-full border border-[#c7d1de] px-4 text-[14px] font-semibold text-[#0b2f57]">
          Open account
        </NativeLink>
      </header>

      <section class="mb-9">
        <p class="m-0 text-[13px] font-semibold uppercase text-[#0b2f57]">
          Secure access
        </p>
        <h1 class="m-0 mt-3 text-[34px] font-semibold leading-[1.05] text-[#071c33]">
          Sign in to trading
        </h1>
        <p class="m-0 mt-3 max-w-75 text-[15px] leading-6 text-[#697586]">
          Access portfolio positions, live orders, and execution controls.
        </p>
      </section>

      <form class="grid gap-5" onSubmit={actions.handleSubmit}>
        <label class="grid gap-2 text-[13px] font-bold uppercase text-[#4b5565]">
          Email address
          <input
            class="h-14 w-full border-0 border-b border-[#c7d1de] bg-transparent px-0 text-[17px] font-semibold text-[#111827] outline-none placeholder:text-[#98a2b3] focus:border-[#0b2f57]"
            type="email"
            value={state.email()}
            onInput={(event) => actions.setEmail(event.currentTarget.value)}
            placeholder="name@example.com"
            autocomplete="email"
            inputmode="email"
            required
          />
        </label>

        <label class="grid gap-2 text-[13px] font-bold uppercase text-[#4b5565]">
          Password
          <input
            class="h-14 w-full border-0 border-b border-[#c7d1de] bg-transparent px-0 text-[17px] font-semibold text-[#111827] outline-none placeholder:text-[#98a2b3] focus:border-[#0b2f57]"
            type="password"
            value={state.password()}
            onInput={(event) => actions.setPassword(event.currentTarget.value)}
            placeholder="Enter password"
            autocomplete="current-password"
            required
          />
        </label>

        <div class="mt-1 flex items-center justify-between">
          <label class="flex items-center gap-2 text-[14px] font-semibold text-[#4b5565]">
            <input type="checkbox" class="h-4 w-4 accent-[#0b2f57]" />
            Remember
          </label>
          <button type="button" class="text-[14px] font-bold text-[#0b2f57]">
            Reset
          </button>
        </div>

        <button
          type="submit"
          class="mt-5 h-14 w-full rounded-full bg-[#0b2f57] text-[16px] font-bold text-white disabled:cursor-not-allowed disabled:bg-[#697586]"
          disabled={state.authLogin.loading}>
          {state.authLogin.loading ? "Logging in..." : "Login"}
        </button>

        <Show when={state.authLogin.error}>
          {(error) => (
            <p class="m-0 text-[14px] font-semibold text-[#b42318]">
              {error().message}
            </p>
          )}
        </Show>
      </form>

      <div class="mt-auto pt-10">
        <button
          type="button"
          class="h-14 w-full rounded-full border border-[#c7d1de] text-[16px] font-bold text-[#0b2f57]">
          Use Face ID
        </button>
        <p class="m-0 mt-5 text-center text-[14px] leading-6 text-[#697586]">
          New to UOB Private Bank?{" "}
          <NativeLink href="/signup" class="font-bold text-[#0b2f57]">
            Start onboarding
          </NativeLink>
        </p>
      </div>
    </SafeAreaLayout>
  );
};
