import { createMemo } from "solid-js";
import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import {
  BridgeUnavailableNote,
  RequestPreview,
  ResultSection,
  RunnerResult,
  UsageSection,
  useRunner,
} from "./shared";

export const DeviceInfoPlayground: Component<UrbPlaygroundProps> = (props) => {
  const runner = useRunner();
  const requestJson = createMemo(() =>
    JSON.stringify({ name: "device:info" }, null, 2),
  );
  const code = `const info = await window.urb.send({ name: "device:info" });`;
  return (
    <>
      <UsageSection code={code} />
      <ResultSection
        fields={[
          ["platform", "android"],
          ["osVersion", "Android OS version."],
          ["model", "Device model."],
          ["appVersionName", "Application version name."],
          ["locale", "Current locale tag."],
          ["timeZone", "Current timezone id."],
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
              () => window.urb.send({ name: "device:info" }),
              "Device info loaded",
            )
          }
        >
          Get device info
        </button>
        <BridgeUnavailableNote bridgeStatus={props.bridgeStatus} />
        <RunnerResult
          status={runner.state.status()}
          error={runner.state.error()}
          resultJson={runner.state.resultJson()}
        />
      </section>
    </>
  );
};
