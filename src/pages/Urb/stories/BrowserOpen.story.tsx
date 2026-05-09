import { createMemo, createSignal } from "solid-js";
import type { Component } from "solid-js";
import type { UrbBrowserMode } from "~/lib/Urb";
import type { UrbPlaygroundProps } from "./index";
import {
  BridgeUnavailableNote,
  ErrorListSection,
  PayloadSection,
  RequestPreview,
  ResultSection,
  RunnerResult,
  UsageSection,
  useRunner,
} from "./shared";

const defaultUrl = "https://venobi.com";

export const BrowserOpenPlayground: Component<UrbPlaygroundProps> = (props) => {
  const runner = useRunner();
  const [url, setUrl] = createSignal(defaultUrl);
  const [mode, setMode] = createSignal<UrbBrowserMode>("external");

  const isValidUrl = createMemo(() => {
    try {
      const parsed = new URL(url().trim());
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  });

  const requestJson = createMemo(() =>
    JSON.stringify(
      { name: "browser:open", payload: { url: url().trim(), mode: mode() } },
      null,
      2,
    ),
  );
  const code = createMemo(
    () => `window.urb.fire({
  name: "browser:open",
  payload: {
    url: ${JSON.stringify(url().trim())},
    mode: ${JSON.stringify(mode())},
  },
});`,
  );

  return (
    <>
      <UsageSection code={code()} />
      <PayloadSection
        description="Open a URL in external browser or in-app browser mode."
        fields={[
          ["url", "Required URL. Supports http/https/mailto/tel natively."],
          ["mode", '"external" or "inApp".'],
        ]}
      />
      <ResultSection
        fields={[["result", "Fire command; no response payload."]]}
      />
      <section class="grid gap-4 border-y border-[#d9e0ea] py-5">
        <div class="flex items-center justify-between">
          <h3 class="m-0 text-[18px] font-bold">Playground</h3>
          <span class="rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
            {props.bridgeStatus()}
          </span>
        </div>
        <label class="grid gap-2">
          <span class="text-[12px] font-bold uppercase text-[#697586]">
            URL
          </span>
          <input
            value={url()}
            onInput={(event) => setUrl(event.currentTarget.value)}
            class="h-11 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-medium outline-none"
          />
        </label>
        <label class="grid gap-2">
          <span class="text-[12px] font-bold uppercase text-[#697586]">
            Mode
          </span>
          <select
            value={mode()}
            onChange={(event) =>
              setMode(event.currentTarget.value as UrbBrowserMode)
            }
            class="h-11 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-medium outline-none">
            <option value="external">external</option>
            <option value="inApp">inApp</option>
          </select>
        </label>
        {!isValidUrl() && (
          <p class="m-0 text-[13px] font-bold text-[#c2413b]">
            URL must be a valid http/https address.
          </p>
        )}
        <RequestPreview json={requestJson()} code={code()} />
        <button
          type="button"
          class="h-12 rounded-lg bg-[#0b2f57] text-[15px] font-bold text-white disabled:opacity-50"
          disabled={
            !window.urb.isAvailable() ||
            runner.state.isRunning() ||
            !isValidUrl()
          }
          onClick={() =>
            runner.actions.run(async () => {
              window.urb.fire({
                name: "browser:open",
                payload: { url: url().trim(), mode: mode() },
              });
              return undefined;
            }, "Browser open fired")
          }>
          Open URL
        </button>
        <BridgeUnavailableNote bridgeStatus={props.bridgeStatus} />
        <RunnerResult
          status={runner.state.status()}
          error={runner.state.error()}
        />
      </section>
      <ErrorListSection
        errors={["URB_COMMAND_FAILED (invalid payload / invalid URL)"]}
      />
    </>
  );
};
