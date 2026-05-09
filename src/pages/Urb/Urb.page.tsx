import { Dynamic } from "solid-js/web";
import { For, Show, createMemo } from "solid-js";
import type { Component } from "solid-js";
import { SafeAreaLayout } from "~/layouts/SafeArea";
import { NativeLink } from "~/lib/NativeNavigation";
import {
  CodeBlock,
  KindBadge,
  PlatformBadge,
  PlatformSupport,
} from "./Urb.components";
import type { UrbDoc, UrbPlatform } from "./Urb.controller";
import { useUrbController as useController } from "./Urb.controller";
import { playgroundById } from "./stories";

export const UrbPage: Component = () => {
  const { actions, state } = useController();

  return (
    <SafeAreaLayout
      class="bg-[#f5f7fa] text-[#111827]"
      contentClass="flex w-full flex-col">
      <header class="safe-area-pt border-b border-[#d9e0ea] bg-white px-5 pb-5">
        <div class="mb-5 flex items-center justify-between gap-3">
          <NativeLink href="/" class="text-[14px] font-bold text-[#0b2f57]">
            Homex
          </NativeLink>
          <span class="rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
            {state.bridgeStatus()}
          </span>
        </div>

        <p class="m-0 text-[12px] font-bold uppercase text-[#697586]">
          Unified Resources Bridge
        </p>
        <h1 class="m-0 mt-2 text-[28px] font-bold leading-tight">
          URB documentation
        </h1>
        <p class="m-0 mt-3 text-[14px] leading-6 text-[#4b5565]">
          URB is the contract between the native shell and the Solid JS UI.
          JavaScript sends typed resource requests through{" "}
          <code class="rounded bg-[#eef2f7] px-1.5 py-0.5 text-[13px]">
            window.urb
          </code>
          , and native returns files, permissions, locations, network data, and
          events through the same bridge.
        </p>
      </header>

      <main class="flex-1 px-5 pb-10 pt-5">
        <Show
          when={state.selectedDoc()}
          fallback={
            <UrbList
              docs={state.filteredDocs()}
              query={state.query()}
              onQuery={actions.setQuery}
            />
          }>
          {(doc) => <UrbDetail doc={doc()} state={state} />}
        </Show>
      </main>
    </SafeAreaLayout>
  );
};

type UrbListProps = {
  docs: UrbDoc[];
  query: string;
  onQuery(value: string): void;
};

const UrbList: Component<UrbListProps> = (props) => {
  const supportedPlatforms = (doc: UrbDoc) =>
    (Object.keys(doc.supported) as UrbPlatform[]).filter(
      (platform) => doc.supported[platform].implemented,
    );

  return (
    <section>
      <div class="mb-5 grid gap-3">
        <label class="text-[12px] font-bold uppercase text-[#697586]">
          Find URB
        </label>
        <input
          value={props.query}
          placeholder="Search camera, fetch, permissions..."
          class="h-12 w-full rounded-lg border border-[#cbd5e1] bg-white px-4 text-[15px] font-medium outline-none focus:border-[#0b2f57]"
          onInput={(event) => props.onQuery(event.currentTarget.value)}
        />
      </div>

      <div class="mb-4 flex items-center justify-between">
        <h2 class="m-0 text-[18px] font-bold">Available URB</h2>
        <span class="text-[13px] font-semibold text-[#697586]">
          {props.docs.length} items
        </span>
      </div>

      <div class="divide-y divide-[#e0e6ef] border-y border-[#d9e0ea] bg-white">
        <For each={props.docs}>
          {(doc) => (
            <NativeLink
              href={`/urb/${encodeURIComponent(doc.id)}`}
              class="block px-4 py-4 text-inherit no-underline">
              <div class="min-w-0">
                <div class="grid gap-2">
                  <p class="m-0 truncate text-[15px] font-bold leading-5">
                    {doc.id}
                  </p>
                  <div class="flex flex-wrap items-center gap-2">
                    <KindBadge kind={doc.kind} />
                    <For each={supportedPlatforms(doc)}>
                      {(platform) => <PlatformBadge platform={platform} />}
                    </For>
                  </div>
                </div>
                <p class="m-0 mt-2 text-[13px] leading-5 text-[#4b5565]">
                  {doc.description}
                </p>
              </div>
            </NativeLink>
          )}
        </For>
      </div>
    </section>
  );
};

type UrbDetailProps = {
  doc: UrbDoc;
  state: ReturnType<typeof useController>["state"];
};

const UrbDetail: Component<UrbDetailProps> = (props) => {
  const Playground = createMemo(() => playgroundById[props.doc.id]);
  const supportedPlatforms = () =>
    (Object.keys(props.doc.supported) as UrbPlatform[]).filter(
      (platform) => props.doc.supported[platform].implemented,
    );

  return (
    <article class="grid gap-5">
      <div>
        <NativeLink
          href="/urb"
          class="text-[14px] font-bold text-[#0b2f57]"
          navDirection="back">
          Back to URB
        </NativeLink>
      </div>

      <section class="border-b border-[#d9e0ea] pb-5">
        <p class="m-0 text-[13px] font-bold text-[#697586]">{props.doc.id}</p>
        <h2 class="m-0 mt-1 text-[26px] font-bold leading-tight">
          {props.doc.title}
        </h2>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <KindBadge kind={props.doc.kind} />
          <For each={supportedPlatforms()}>
            {(platform) => <PlatformBadge platform={platform} />}
          </For>
        </div>
        <p class="m-0 mt-3 text-[14px] leading-6 text-[#4b5565]">
          {props.doc.description}
        </p>
      </section>

      <PlatformSupport
        doc={props.doc}
        currentPlatform={props.state.currentPlatform}
      />

      <Show when={Playground()} fallback={<ComingSoon doc={props.doc} />}>
        {(PlaygroundComponent) => (
          <Dynamic
            component={PlaygroundComponent()}
            bridgeStatus={props.state.bridgeStatus}
          />
        )}
      </Show>
    </article>
  );
};

const ComingSoon: Component<{ doc: UrbDoc }> = (props) => {
  return (
    <section class="border-y border-[#d9e0ea] py-5">
      <h3 class="m-0 text-[18px] font-bold">Documentation unavailable</h3>
      <p class="m-0 mt-2 text-[14px] leading-6 text-[#4b5565]">
        This URB is registered in the catalog, but no module is mapped for this
        route yet.
      </p>
      <CodeBlock
        code={
          props.doc.kind === "send"
            ? `await window.urb.send({ name: "${props.doc.id}" });`
            : props.doc.kind === "fire"
              ? `window.urb.fire({ name: "${props.doc.id}", payload: {} });`
              : `window.urb.on("${props.doc.id}", (event) => console.log(event));`
        }
      />
    </section>
  );
};
