import { For, Show, createMemo, createSignal } from "solid-js";
import type { Component, JSX } from "solid-js";
import { UrbError } from "~/lib/Urb";
import { CodeBlock, FieldList } from "../Urb.components";
import type { UrbPlaygroundProps } from "./index";

export const BridgeUnavailableNote: Component<UrbPlaygroundProps> = (props) => {
  void props.bridgeStatus;
  return (
    <Show when={!window.urb.isAvailable()}>
      <p class="m-0 text-[13px] leading-5 text-[#697586]">
        Live execution is disabled in web preview because the native bridge is
        not connected.
      </p>
    </Show>
  );
};

export const UsageSection: Component<{ code: string }> = (props) => {
  return (
    <section class="grid gap-3">
      <h3 class="m-0 text-[18px] font-bold">Usage</h3>
      <CodeBlock code={props.code} />
    </section>
  );
};

export const PayloadSection: Component<{
  description: JSX.Element;
  fields: [string, string][];
}> = (props) => {
  return (
    <section class="grid gap-3 border-y border-[#d9e0ea] py-5">
      <h3 class="m-0 text-[18px] font-bold">Payload</h3>
      <p class="m-0 text-[14px] leading-6 text-[#4b5565]">
        {props.description}
      </p>
      <FieldList items={props.fields} />
    </section>
  );
};

export const ResultSection: Component<{
  description?: JSX.Element;
  fields: [string, string][];
}> = (props) => {
  return (
    <section class="grid gap-3">
      <h3 class="m-0 text-[18px] font-bold">Result</h3>
      <FieldList items={props.fields} />
      <Show when={props.description}>
        <p class="m-0 text-[14px] leading-6 text-[#4b5565]">
          {props.description}
        </p>
      </Show>
    </section>
  );
};

export const ErrorListSection: Component<{ errors: string[] }> = (props) => {
  return (
    <section class="grid gap-3">
      <h3 class="m-0 text-[18px] font-bold">Likely errors</h3>
      <div class="flex flex-wrap gap-2">
        <For each={props.errors}>
          {(error) => (
            <code class="rounded bg-[#eef2f7] px-2 py-1 text-[12px] font-bold text-[#364152]">
              {error}
            </code>
          )}
        </For>
      </div>
    </section>
  );
};

export const DocsOnlyRecommendation: Component<{
  recommendation: string;
  code: string;
}> = (props) => {
  return (
    <section class="grid gap-3 border-y border-[#d9e0ea] py-5">
      <h3 class="m-0 text-[18px] font-bold">Implementation recommendation</h3>
      <p class="m-0 text-[14px] leading-6 text-[#4b5565]">
        {props.recommendation}
      </p>
      <CodeBlock code={props.code} />
    </section>
  );
};

export const RequestPreview: Component<{ json: string; code: string }> = (
  props,
) => {
  const [copied, setCopied] = createSignal(false);

  const copyCode = async () => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(props.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div class="grid gap-3">
      <div class="flex items-center justify-between gap-3">
        <p class="m-0 text-[13px] font-bold uppercase text-[#697586]">
          Request JSON
        </p>
        <button
          type="button"
          class="h-8 rounded-lg border border-[#0b2f57] px-3 text-[12px] font-bold text-[#0b2f57] disabled:opacity-50"
          disabled={!navigator.clipboard}
          onClick={copyCode}>
          {copied() ? "Copied" : "Copy code"}
        </button>
      </div>
      <CodeBlock code={props.json} />
    </div>
  );
};

export const useRunner = () => {
  const [isRunning, setIsRunning] = createSignal(false);
  const [error, setError] = createSignal("");
  const [resultJson, setResultJson] = createSignal("");
  const [status, setStatus] = createSignal("");

  const run = async (
    fn: () => Promise<unknown>,
    successLabel = "Completed",
  ) => {
    if (!window.urb.isAvailable()) return;
    setIsRunning(true);
    setError("");
    setStatus("");
    setResultJson("");

    try {
      const result = await fn();
      if (result !== undefined) {
        setResultJson(JSON.stringify(result, replacer, 2));
      }
      setStatus(successLabel);
    } catch (runError) {
      setError(formatBridgeError(runError));
    } finally {
      setIsRunning(false);
    }
  };

  return {
    state: {
      error,
      isRunning,
      resultJson,
      status,
    },
    actions: {
      run,
    },
  };
};

export const RunnerResult: Component<{
  status?: string;
  error?: string;
  resultJson?: string;
}> = (props) => {
  const hasAnything = createMemo(() => {
    return Boolean(props.status || props.error || props.resultJson);
  });

  return (
    <Show when={hasAnything()}>
      <div class="grid gap-3">
        <Show when={props.status}>
          <p class="m-0 rounded-lg border border-[#c6eed5] bg-[#eefcf3] px-4 py-3 text-[13px] font-bold text-[#0b7a46]">
            {props.status}
          </p>
        </Show>
        <Show when={props.error}>
          <p class="m-0 rounded-lg border border-[#f2b8b5] bg-[#fff1f0] px-4 py-3 text-[13px] font-bold text-[#c2413b]">
            {props.error}
          </p>
        </Show>
        <Show when={props.resultJson}>
          <CodeBlock code={props.resultJson ?? ""} />
        </Show>
      </div>
    </Show>
  );
};

const formatBridgeError = (error: unknown) => {
  if (error instanceof UrbError) {
    return `${error.code}: ${error.message}`;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Native bridge failed";
};

const replacer = (_: string, value: unknown) => {
  if (value instanceof File) {
    return {
      name: value.name,
      type: value.type,
      size: value.size,
    };
  }
  if (value instanceof ArrayBuffer) {
    return {
      type: "ArrayBuffer",
      byteLength: value.byteLength,
    };
  }
  return value;
};
