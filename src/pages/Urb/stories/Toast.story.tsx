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

export const ToastPlayground: Component<UrbPlaygroundProps> = (props) => {
  const runner = useRunner();
  const [text, setText] = createSignal("Hello from URB docs");
  const requestJson = createMemo(() =>
    JSON.stringify(
      { name: "toast", payload: { text: text().trim() || "Hello from URB docs" } },
      null,
      2,
    ),
  );
  const code = createMemo(() => `window.urb.fire({
  name: "toast",
  payload: { text: ${JSON.stringify(text().trim() || "Hello from URB docs")} },
});`);

  return (
    <>
      <UsageSection code={code()} />
      <PayloadSection
        description="Show a short native Android toast message."
        fields={[["text", "Required non-empty message string."]]}
      />
      <ResultSection fields={[["result", "Fire command; no response payload."]]} />
      <section class="grid gap-4 border-y border-[#d9e0ea] py-5">
        <div class="flex items-center justify-between">
          <h3 class="m-0 text-[18px] font-bold">Playground</h3>
          <span class="rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
            {props.bridgeStatus()}
          </span>
        </div>
        <label class="grid gap-2">
          <span class="text-[12px] font-bold uppercase text-[#697586]">Toast text</span>
          <input
            value={text()}
            onInput={(event) => setText(event.currentTarget.value)}
            class="h-11 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-medium outline-none"
          />
        </label>
        <RequestPreview json={requestJson()} code={code()} />
        <button
          type="button"
          class="h-12 rounded-lg bg-[#0b2f57] text-[15px] font-bold text-white disabled:opacity-50"
          disabled={!window.urb.isAvailable() || runner.state.isRunning() || !text().trim()}
          onClick={() =>
            runner.actions.run(
              async () => {
                window.urb.fire({
                  name: "toast",
                  payload: { text: text().trim() },
                });
                return undefined;
              },
              "Toast fired",
            )
          }
        >
          Show toast
        </button>
        <BridgeUnavailableNote bridgeStatus={props.bridgeStatus} />
        <RunnerResult status={runner.state.status()} error={runner.state.error()} />
      </section>
      <ErrorListSection errors={["(No native response for fire commands)"]} />
    </>
  );
};
