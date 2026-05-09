import { createMemo, createSignal } from "solid-js";
import type { Component } from "solid-js";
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

const defaultKey = "urb.demo.value";

export const SecureStorageSetPlayground: Component<UrbPlaygroundProps> = (
  props,
) => {
  const runner = useRunner();
  const [key, setKey] = createSignal(defaultKey);
  const [value, setValue] = createSignal("Saved from URB docs");
  const payload = createMemo(() => ({ key: key(), value: value() }));
  const requestJson = createMemo(() =>
    JSON.stringify({ name: "secureStorage:set", payload: payload() }, null, 2),
  );
  const code = createMemo(() => `await window.urb.send({
  name: "secureStorage:set",
  payload: ${JSON.stringify(payload(), null, 2).replace(/\n/g, "\n  ")},
});`);
  return (
    <>
      <UsageSection code={code()} />
      <PayloadSection
        description="Persist a string value in encrypted native storage."
        fields={[
          ["key", "Required storage key."],
          ["value", "Required string value."],
        ]}
      />
      <ResultSection fields={[["result", "No payload on success."]]} />
      <section class="grid gap-4 border-y border-[#d9e0ea] py-5">
        <div class="flex items-center justify-between">
          <h3 class="m-0 text-[18px] font-bold">Playground</h3>
          <span class="rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
            {props.bridgeStatus()}
          </span>
        </div>
        <label class="grid gap-2">
          <span class="text-[12px] font-bold uppercase text-[#697586]">Key</span>
          <input value={key()} onInput={(e) => setKey(e.currentTarget.value)} class="h-11 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-medium outline-none" />
        </label>
        <label class="grid gap-2">
          <span class="text-[12px] font-bold uppercase text-[#697586]">Value</span>
          <input value={value()} onInput={(e) => setValue(e.currentTarget.value)} class="h-11 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-medium outline-none" />
        </label>
        <RequestPreview json={requestJson()} code={code()} />
        <button type="button" class="h-12 rounded-lg bg-[#0b2f57] text-[15px] font-bold text-white disabled:opacity-50" disabled={!window.urb.isAvailable() || runner.state.isRunning() || !key().trim()} onClick={() => runner.actions.run(() => window.urb.send({ name: "secureStorage:set", payload: payload() }), "Secure value saved")}>
          Save secure value
        </button>
        <BridgeUnavailableNote bridgeStatus={props.bridgeStatus} />
        <RunnerResult status={runner.state.status()} error={runner.state.error()} />
      </section>
      <ErrorListSection errors={["URB_INVALID_SECURE_STORAGE_PAYLOAD", "URB_SECURE_STORAGE_WRITE_FAILED"]} />
    </>
  );
};
