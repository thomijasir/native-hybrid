import { For, Show } from "solid-js";
import type { Accessor, Component } from "solid-js";
import type { UrbDoc, UrbPlatform } from "./Urb.controller";

export const KindBadge: Component<{ kind: UrbDoc["kind"] }> = (props) => {
  const label = () => {
    if (props.kind === "send") return "send";
    if (props.kind === "fire") return "fire";
    return "event";
  };

  return (
    <span class="rounded-full bg-[#eef2f7] px-2.5 py-1 text-[11px] font-bold uppercase text-[#364152]">
      {label()}
    </span>
  );
};

export const PlatformBadge: Component<{
  platform: UrbPlatform | "unsupported";
}> = (props) => {
  const label = () => {
    if (props.platform === "android") return "Android";
    if (props.platform === "ios") return "iOS";
    return "Unsupported here";
  };

  const tone = () => {
    if (props.platform === "ios") {
      return "border-[#bed8ff] bg-[#eff6ff] text-[#1d4ed8]";
    }
    if (props.platform === "android") {
      return "border-[#c6eed5] bg-[#eefcf3] text-[#0b7a46]";
    }
    return "border-[#f2b8b5] bg-[#fff1f0] text-[#c2413b]";
  };

  return (
    <span
      class={`rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase ${tone()}`}>
      {label()}
    </span>
  );
};

export const PlatformSupport: Component<{
  doc: UrbDoc;
  currentPlatform: Accessor<UrbPlatform | undefined>;
}> = (props) => {
  const supportedPlatforms = () =>
    (Object.keys(props.doc.supported) as UrbPlatform[]).filter(
      (platform) => props.doc.supported[platform].implemented,
    );

  const unsupportedHere = () => {
    const platform = props.currentPlatform();
    return Boolean(platform && !props.doc.supported[platform].implemented);
  };

  const currentPlatformNote = () => {
    const platform = props.currentPlatform();
    if (!platform) return undefined;
    return props.doc.supported[platform].note;
  };

  return (
    <section
      class={`grid gap-3 border-y px-4 py-4 ${
        unsupportedHere()
          ? "border-[#f2b8b5] bg-[#fff7f7]"
          : "border-[#d9e0ea] bg-white"
      }`}>
      <div class="flex flex-wrap items-center gap-2">
        <For each={supportedPlatforms()}>
          {(platform) => <PlatformBadge platform={platform} />}
        </For>
        <Show when={unsupportedHere()}>
          <PlatformBadge platform="unsupported" />
        </Show>
      </div>
      <Show
        when={props.currentPlatform()}
        fallback={
          <p class="m-0 text-[13px] leading-5 text-[#697586]">
            Platform support is shown statically. Open this page inside a native
            shell to check support for the current platform.
          </p>
        }>
        {(platform) => (
          <p
            class={`m-0 text-[13px] leading-5 ${
              unsupportedHere() ? "font-bold text-[#c2413b]" : "text-[#4b5565]"
            }`}>
            {unsupportedHere()
              ? `This URB is not implemented on ${platform() === "ios" ? "iOS" : "Android"} in the current native shell.`
              : `This URB is implemented on the current ${platform() === "ios" ? "iOS" : "Android"} shell.`}
          </p>
        )}
      </Show>
      <Show when={currentPlatformNote()}>
        <p class="m-0 text-[13px] leading-5 text-[#697586]">
          {currentPlatformNote()}
        </p>
      </Show>
    </section>
  );
};

export const FieldList: Component<{ items: [string, string][] }> = (props) => {
  return (
    <div class="divide-y divide-[#e0e6ef] border-y border-[#d9e0ea] bg-white">
      <For each={props.items}>
        {([name, description]) => (
          <div class="grid gap-1 px-4 py-3 text-[13px] leading-5">
            <code class="font-bold text-[#111827]">{name}</code>
            <p class="m-0 text-[#4b5565]">{description}</p>
          </div>
        )}
      </For>
    </div>
  );
};

export const NumberControl: Component<{
  label: string;
  min: number;
  max: number;
  value: number;
  disabled?: boolean;
  onInput(value: number): void;
}> = (props) => {
  return (
    <label class="grid gap-2">
      <span class="text-[12px] font-bold uppercase text-[#697586]">
        {props.label}
      </span>
      <input
        type="number"
        min={props.min}
        max={props.max}
        value={props.value}
        disabled={props.disabled}
        class="h-11 min-w-0 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-bold outline-none disabled:bg-[#eef2f7] disabled:text-[#697586]"
        onInput={(event) => props.onInput(event.currentTarget.valueAsNumber)}
      />
    </label>
  );
};

export const CodeBlock: Component<{ code: string }> = (props) => {
  return (
    <pre class="m-0 overflow-x-auto rounded-lg bg-[#101828] p-4 text-[12px] leading-5 text-[#e5e7eb]">
      <code>{props.code}</code>
    </pre>
  );
};
