import { Show, createMemo, createSignal } from "solid-js";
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

export const FetchPlayground: Component<UrbPlaygroundProps> = (props) => {
  const runner = useRunner();
  const [url, setUrl] = createSignal("https://jsonplaceholder.typicode.com/posts/1");
  const [method, setMethod] = createSignal<"GET" | "POST">("GET");

  const payload = createMemo(() => {
    if (method() === "POST") {
      return {
        url: url(),
        method: "POST",
        bodyJson: {
          title: "URB fetch demo",
          body: "Posted from URB docs playground",
          userId: 1,
        },
      };
    }

    return {
      url: url(),
      method: "GET",
      headers: {
        accept: "application/json",
      },
    };
  });

  const requestJson = createMemo(() =>
    JSON.stringify({ name: "fetch", payload: payload() }, null, 2),
  );
  const code = createMemo(() => {
    return `const response = await window.urb.send({
  name: "fetch",
  payload: ${JSON.stringify(payload(), null, 2).replace(/\n/g, "\n  ")},
});

if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
const data = await response.json();`;
  });

  return (
    <>
      <UsageSection code={code()} />
      <PayloadSection
        description="Perform HTTP through native Android networking with host and payload policies."
        fields={[
          ["url", "Required request URL."],
          ["method", "HTTP method, default GET."],
          ["headers", "Record or header tuples."],
          ["bodyJson", "JSON body encoded as text."],
          ["body", "Text/base64/multipart body variants."],
        ]}
      />
      <ResultSection
        fields={[
          ["status", "HTTP status code."],
          ["statusText", "HTTP status text."],
          ["headers", "Response header tuples."],
          ["body", "Response body exposed through Response APIs."],
          ["url", "Final response URL."],
        ]}
      />
      <section class="grid gap-4 border-y border-[#d9e0ea] py-5">
        <div class="flex items-center justify-between">
          <h3 class="m-0 text-[18px] font-bold">Playground</h3>
          <span class="rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
            {props.bridgeStatus()}
          </span>
        </div>
        <label class="grid gap-2">
          <span class="text-[12px] font-bold uppercase text-[#697586]">URL</span>
          <input
            value={url()}
            onInput={(event) => setUrl(event.currentTarget.value)}
            class="h-11 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-medium outline-none"
          />
        </label>
        <label class="grid gap-2">
          <span class="text-[12px] font-bold uppercase text-[#697586]">Method</span>
          <select
            value={method()}
            onChange={(event) => setMethod(event.currentTarget.value as "GET" | "POST")}
            class="h-11 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[14px] font-medium outline-none"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>
        </label>
        <Show when={method() === "POST"}>
          <p class="m-0 text-[13px] leading-5 text-[#697586]">
            POST uses a fixed JSON demo payload to keep this playground safe.
          </p>
        </Show>
        <RequestPreview json={requestJson()} code={code()} />
        <button
          type="button"
          class="h-12 rounded-lg bg-[#0b2f57] text-[15px] font-bold text-white disabled:opacity-50"
          disabled={!window.urb.isAvailable() || runner.state.isRunning() || !url().trim()}
          onClick={() =>
            runner.actions.run(
              async () => {
                const response = await window.urb.send({
                  name: "fetch",
                  payload: payload(),
                });
                const data = await response
                  .clone()
                  .json()
                  .catch(async () => await response.text());
                return {
                  status: response.status,
                  statusText: response.statusText,
                  ok: response.ok,
                  data,
                };
              },
              "Fetch completed",
            )
          }
        >
          {runner.state.isRunning() ? "Fetching" : "Run fetch"}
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
          "FETCH_INVALID_PAYLOAD",
          "FETCH_NETWORK_ERROR",
          "FETCH_RESPONSE_TOO_LARGE",
        ]}
      />
    </>
  );
};
