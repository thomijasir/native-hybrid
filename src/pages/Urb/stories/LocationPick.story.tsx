import { createMemo } from "solid-js";
import type { Component } from "solid-js";
import type { LocationPickPayload } from "~/lib/Urb";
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

export const LocationPickPlayground: Component<UrbPlaygroundProps> = (
  props,
) => {
  const runner = useRunner();
  const payload: LocationPickPayload = {
    accuracy: "fine",
    initialLocation: {
      latitude: 1.3521,
      longitude: 103.8198,
      accuracyMeters: 120,
    },
    timeoutMs: 10000,
  };
  const requestJson = createMemo(() =>
    JSON.stringify({ name: "location:pick", payload }, null, 2),
  );
  const code = `const picked = await window.urb.send({
  name: "location:pick",
  payload: ${JSON.stringify(payload, null, 2).replace(/\n/g, "\n  ")},
});`;
  return (
    <>
      <UsageSection code={code} />
      <PayloadSection
        description="Open native map picker and return selected coordinates."
        fields={[
          ["initialLocation", "Optional starting coordinates."],
          ["accuracy", '"fine" or "coarse".'],
          ["timeoutMs", "Native location preload timeout."],
        ]}
      />
      <ResultSection
        fields={[
          ["latitude", "Picked latitude."],
          ["longitude", "Picked longitude."],
          ["pickedAt", "ISO timestamp when selection completed."],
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
              () => window.urb.send({ name: "location:pick", payload }),
              "Location picked",
            )
          }>
          Open location picker
        </button>
        <BridgeUnavailableNote bridgeStatus={props.bridgeStatus} />
        <RunnerResult
          status={runner.state.status()}
          error={runner.state.error()}
          resultJson={runner.state.resultJson()}
        />
      </section>
      <ErrorListSection
        errors={[
          "LOCATION_PICKER_BUSY",
          "LOCATION_PERMISSION_DENIED",
          "LOCATION_PICKER_CANCELLED",
          "LOCATION_PICKER_FAILED",
        ]}
      />
    </>
  );
};
