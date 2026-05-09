import { createMemo } from "solid-js";
import type { Component } from "solid-js";
import type { PermissionsRequestPayload } from "~/lib/Urb";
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

export const PermissionsRequestPlayground: Component<UrbPlaygroundProps> = (
  props,
) => {
  const runner = useRunner();
  const availablePermissionNames = [
    "camera",
    "microphone",
    "contacts",
    "phone",
    "location:coarse",
    "location:fine",
    "notifications",
    "photos",
    "nearby:bluetooth",
    "nearby:wifi",
  ] as const;
  const payload: PermissionsRequestPayload = {
    names: ["camera"],
  };
  const requestJson = createMemo(() =>
    JSON.stringify({ name: "permissions:request", payload }, null, 2),
  );
  const code = `const result = await window.urb.send({
  name: "permissions:request",
  payload: ${JSON.stringify(payload, null, 2).replace(/\n/g, "\n  ")},
});`;

  return (
    <>
      <UsageSection code={code} />
      <PayloadSection
        description="Request one or more runtime permissions from native Android."
        fields={[["names", "Required list of URB permission names."]]}
      />
      <section class="grid gap-2 border-y border-[#d9e0ea] py-4">
        <h3 class="m-0 text-[14px] font-bold text-[#111827]">
          Available permission names
        </h3>
        <div class="flex flex-wrap gap-2">
          {availablePermissionNames.map((name) => (
            <code class="rounded bg-[#eef2f7] px-2 py-1 text-[12px] font-bold text-[#364152]">
              {name}
            </code>
          ))}
        </div>
      </section>
      <ResultSection
        fields={[
          ["name", "URB permission name."],
          ["status", "granted | denied | notRequired | notDeclared."],
          ["granted", "Boolean derived from status."],
          ["shouldShowRationale", "Android rationale hint."],
          ["androidPermissions", "Mapped Android permission strings."],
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
              () => window.urb.send({ name: "permissions:request", payload }),
              "Permission request completed",
            )
          }>
          {runner.state.isRunning() ? "Requesting" : "Request permission"}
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
          "PERMISSIONS_BUSY",
          "PERMISSIONS_INVALID_PAYLOAD",
          "PERMISSIONS_REQUEST_FAILED",
        ]}
      />
    </>
  );
};
