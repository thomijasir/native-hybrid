import type { Component } from "solid-js";
import { SafeAreaLayout } from "~/layouts/SafeArea";
import { NativeLink } from "~/lib/NativeNavigation";
import { useSignUpController as useController } from "./SignUp.controller";

export const SignUpPage: Component = () => {
  const { actions, state } = useController();

  return (
    <SafeAreaLayout
      class="bg-[#f5f7fa] text-[#111827]"
      contentClass="safe-area-pt flex w-full flex-col px-5 pb-6">
      <header class="mb-8 flex items-center justify-between">
        <NativeLink href="/" class="grid gap-0.5">
          <span class="text-[11px] font-semibold uppercase text-[#697586]">
            UOB
          </span>
          <span class="text-[18px] font-bold leading-none text-[#071c33]">
            Private Bank
          </span>
        </NativeLink>
        <NativeLink
          href="/login"
          class="inline-flex h-10 items-center justify-center rounded-full border border-[#c7d1de] px-4 text-[14px] font-semibold text-[#0b2f57]">
          Login
        </NativeLink>
      </header>

      <section class="mb-8">
        <p class="m-0 text-[13px] font-semibold uppercase text-[#0b2f57]">
          Private client onboarding
        </p>
        <h1 class="m-0 mt-3 text-[34px] font-semibold leading-[1.05] text-[#071c33]">
          Open your trading access
        </h1>
        <p class="m-0 mt-3 max-w-77.5 text-[15px] leading-6 text-[#697586]">
          Create a secure profile for portfolio monitoring and mobile trade
          execution.
        </p>
      </section>

      <form class="grid gap-5" onSubmit={actions.handleSubmit}>
        <label class="grid gap-2 text-[13px] font-bold uppercase text-[#4b5565]">
          Full legal name
          <input
            class="h-14 w-full border-0 border-b border-[#c7d1de] bg-transparent px-0 text-[17px] font-semibold text-[#111827] outline-none placeholder:text-[#98a2b3] focus:border-[#0b2f57]"
            type="text"
            value={state.fullName()}
            onInput={(event) => actions.setFullName(event.currentTarget.value)}
            placeholder="Enter full name"
            autocomplete="name"
            required
          />
        </label>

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
            placeholder="Create password"
            autocomplete="new-password"
            required
          />
        </label>

        <div class="grid gap-3 pt-1">
          <label class="flex items-start gap-3 text-[13px] leading-5 text-[#4b5565]">
            <input
              type="checkbox"
              class="mt-0.5 h-4 w-4 shrink-0 accent-[#0b2f57]"
              required
            />
            I confirm this device can be used for secure mobile trading.
          </label>
        </div>

        <button
          type="submit"
          class="mt-4 h-14 w-full rounded-full bg-[#0b2f57] text-[16px] font-bold text-white">
          Continue
        </button>
      </form>

      <p class="m-0 mt-auto pt-10 text-center text-[14px] leading-6 text-[#697586]">
        Already onboarded?{" "}
        <NativeLink href="/login" class="font-bold text-[#0b2f57]">
          Login to your account
        </NativeLink>
      </p>
    </SafeAreaLayout>
  );
};
