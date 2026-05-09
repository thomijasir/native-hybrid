import { createMemo } from "solid-js";
import type { Component } from "solid-js";
import type { DocumentsPickPayload } from "~/lib/Urb";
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

export const DocumentPickPlayground: Component<UrbPlaygroundProps> = (
  props,
) => {
  const runner = useRunner();
  const payload: DocumentsPickPayload = {
    multiple: false,
    mimeTypes: ["*/*"],
    maxItems: 1,
  };
  const requestJson = createMemo(() =>
    JSON.stringify({ name: "document:pick", payload }, null, 2),
  );
  const code = `const result = await window.urb.send({
  name: "document:pick",
  payload: ${JSON.stringify(payload, null, 2).replace(/\n/g, "\n  ")},
});`;

  return (
    <>
      <UsageSection code={code} />
      <PayloadSection
        description="Pick documents from Android document providers."
        fields={[
          ["multiple", "Allow selecting multiple documents."],
          ["mimeTypes", 'Allowed MIME types, e.g. ["application/pdf"].'],
          ["maxItems", "Maximum item count when multiple is enabled."],
        ]}
      />
      <ResultSection
        fields={[
          ["files", "Array of File objects."],
          ["items", "Metadata for each selected document."],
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
              () => window.urb.send({ name: "document:pick", payload }),
              "Document picked",
            )
          }>
          {runner.state.isRunning() ? "Opening picker" : "Pick document"}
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
          "DOCUMENT_PICKER_BUSY",
          "DOCUMENT_PICKER_INVALID_PAYLOAD",
          "DOCUMENT_PICKER_CANCELLED",
          "DOCUMENT_PICKER_FAILED",
          "DOCUMENT_PICKER_UNREADABLE_URI",
        ]}
      />
    </>
  );
};
