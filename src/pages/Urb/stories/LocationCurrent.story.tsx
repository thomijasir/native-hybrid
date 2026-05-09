import { createMemo } from "solid-js";
import type { Component } from "solid-js";
import type { LocationGetCurrentPayload } from "~/lib/Urb";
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

export const LocationCurrentPlayground: Component<UrbPlaygroundProps> = (
  props,
) => {
  const runner = useRunner();
  const payload: LocationGetCurrentPayload = {
    accuracy: "fine",
    timeoutMs: 10000,
  };
  const requestJson = createMemo(() =>
    JSON.stringify({ name: "location:current", payload }, null, 2),
  );
  const code = `const result = await window.urb.send({
  name: "location:current",
  payload: ${JSON.stringify(payload, null, 2).replace(/\n/g, "\n  ")},
});`;

  return (
    <>
      <UsageSection code={code} />
      <PayloadSection
        description="Read the current location using the native location provider."
        fields={[
          ["accuracy", '"fine" or "coarse".'],
          ["timeoutMs", "Timeout in milliseconds, clamped natively."],
        ]}
      />
      <ResultSection
        fields={[
          ["latitude", "Latitude coordinate."],
          ["longitude", "Longitude coordinate."],
          ["accuracyMeters", "Optional accuracy radius."],
          ["provider", "gps | network | passive | unknown."],
          ["capturedAt", "ISO timestamp."],
        ]}
      />
      <section class="grid gap-4 border-y border-[#d9e0ea] py-5">
        <div class="flex items-center justify-between">
          <h3 class="m-0 text-[18px] font-bold">Playground</h3>
          <span class="rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
            {props.bridgeStatus()}
          </span>
        </div>
        <RequestPreview json={requestJson()} code={code} />
        <button
          type="button"
          class="h-12 rounded-lg bg-[#0b2f57] text-[15px] font-bold text-white disabled:opacity-50"
          disabled={!window.urb.isAvailable() || runner.state.isRunning()}
          onClick={() =>
            runner.actions.run(
              () => window.urb.send({ name: "location:current", payload }),
              "Location received",
            )
          }>
          {runner.state.isRunning() ? "Locating" : "Get current location"}
        </button>
        <BridgeUnavailableNote bridgeStatus={props.bridgeStatus} />
        <RunnerResult
          status={runner.state.status()}
          error={runner.state.error()}
          resultJson={runner.state.resultJson()}
        />
      </section>
      <ErrorListSection
        errors={["LOCATION_PERMISSION_DENIED", "LOCATION_UNAVAILABLE"]}
      />
    </>
  );
};
