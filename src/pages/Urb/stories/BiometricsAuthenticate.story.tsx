import { createMemo, createSignal } from "solid-js";
import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { BridgeUnavailableNote, ErrorListSection, PayloadSection, RequestPreview, ResultSection, RunnerResult, UsageSection, useRunner } from "./shared";

export const BiometricsAuthenticatePlayground: Component<UrbPlaygroundProps> = (props) => {
  const runner = useRunner();
  const [reason, setReason] = createSignal("Authenticate from URB docs");
  const payload = createMemo(() => ({ reason: reason() }));
  const requestJson = createMemo(() => JSON.stringify({ name: "biometrics:authenticate", payload: payload() }, null, 2));
  const code = createMemo(() => `await window.urb.send({
  name: "biometrics:authenticate",
  payload: ${JSON.stringify(payload(), null, 2).replace(/\n/g, "\n  ")},
});`);
  return (
    <>
      <UsageSection code={code()} />
      <PayloadSection description="Trigger native biometric prompt." fields={[["reason", "Optional subtitle explaining why auth is needed."]]} />
      <ResultSection fields={[["authenticated", "true on successful authentication."]]} />
      <section class="grid gap-4 border-y border-[#d9e0ea] py-5">
        <div class="flex items-center justify-between">
          <h3 class="m-0 text-[18px] font-bold">Playground</h3>
          <span class="rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">{props.bridgeStatus()}</span>
        </div>
        <label class="grid gap-2">
          <span class="text-[12px] font-bold uppercase text-[#697586]">Reason</span>
          <input value={reason()} onInput={(e) => setReason(e.currentTarget.value)} class="h-11 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-medium outline-none" />
        </label>
        <RequestPreview json={requestJson()} code={code()} />
        <button type="button" class="h-12 rounded-lg bg-[#0b2f57] text-[15px] font-bold text-white disabled:opacity-50" disabled={!window.urb.isAvailable() || runner.state.isRunning()} onClick={() => runner.actions.run(() => window.urb.send({ name: "biometrics:authenticate", payload: payload() }), "Authentication flow finished")}>
          Authenticate
        </button>
        <BridgeUnavailableNote bridgeStatus={props.bridgeStatus} />
        <RunnerResult status={runner.state.status()} error={runner.state.error()} resultJson={runner.state.resultJson()} />
      </section>
      <ErrorListSection errors={["URB_BIOMETRICS_BUSY", "URB_BIOMETRICS_UNAVAILABLE", "URB_BIOMETRICS_AUTH_FAILED"]} />
    </>
  );
};
