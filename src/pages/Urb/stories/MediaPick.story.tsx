import { Show, createMemo, createSignal, onCleanup } from "solid-js";
import type { Component } from "solid-js";
import type { MediaPickPayload, UrbPickedFile } from "~/lib/Urb";
import { CodeBlock } from "../Urb.components";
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

type PickedMediaPreview = Omit<UrbPickedFile, "file"> & {
  previewUrl: string;
  fileSize: string;
  isImage: boolean;
  isVideo: boolean;
};

export const MediaPickPlayground: Component<UrbPlaygroundProps> = (props) => {
  const runner = useRunner();
  const [pickedMedia, setPickedMedia] = createSignal<PickedMediaPreview>();
  let previewUrl = "";

  const payload: MediaPickPayload = {
    type: "imageAndVideo",
    multiple: false,
    maxItems: 1,
  };
  const requestJson = createMemo(() =>
    JSON.stringify({ name: "media:pick", payload }, null, 2),
  );
  const code = `const result = await window.urb.send({
  name: "media:pick",
  payload: ${JSON.stringify(payload, null, 2).replace(/\n/g, "\n  ")},
});`;

  onCleanup(() => {
    revokePreviewUrl();
  });

  const pickMedia = () => {
    void runner.actions.run(async () => {
      revokePreviewUrl();
      setPickedMedia(undefined);

      const result = await window.urb.send({ name: "media:pick", payload });
      const item = result.items[0];
      if (!item) return;

      previewUrl = URL.createObjectURL(item.file);
      setPickedMedia({
        fileName: item.fileName,
        mimeType: item.mimeType,
        size: item.size,
        createdAt: item.createdAt,
        previewUrl,
        fileSize: formatFileSize(item.file.size),
        isImage: item.mimeType.startsWith("image/"),
        isVideo: item.mimeType.startsWith("video/"),
      });
    }, "Media picked");
  };

  const revokePreviewUrl = () => {
    if (!previewUrl) return;
    URL.revokeObjectURL(previewUrl);
    previewUrl = "";
  };

  return (
    <>
      <UsageSection code={code} />
      <PayloadSection
        description="Pick media files from the native photo picker."
        fields={[
          ["multiple", "Allow selecting multiple files."],
          ["type", '"image" | "video" | "imageAndVideo".'],
          ["maxItems", "Maximum number of files when multiple is enabled."],
          ["compression", "Optional image compression settings."],
        ]}
      />
      <ResultSection
        description="Native file items are transformed into browser File objects."
        fields={[
          ["files", "Array of File objects."],
          ["items", "Metadata for each selected file."],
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
          onClick={pickMedia}>
          {runner.state.isRunning() ? "Opening picker" : "Pick media"}
        </button>
        <BridgeUnavailableNote bridgeStatus={props.bridgeStatus} />
        <Show when={pickedMedia()}>
          {(media) => (
            <div class="grid gap-3 border border-[#d9e0ea] bg-white p-4">
              <Show
                when={media().isImage}
                fallback={
                  <Show when={media().isVideo}>
                    <video
                      src={media().previewUrl}
                      controls
                      class="aspect-4/3 w-full bg-black object-contain"
                    />
                  </Show>
                }>
                <img
                  src={media().previewUrl}
                  alt="Selected media preview"
                  class="aspect-4/3 w-full object-cover"
                />
              </Show>
              <div class="grid gap-1 text-[13px] leading-5 text-[#4b5565]">
                <p class="m-0 font-bold text-[#111827]">{media().fileName}</p>
                <p class="m-0">
                  {media().mimeType} · {media().fileSize}
                </p>
                <p class="m-0">{media().createdAt}</p>
              </div>
              <CodeBlock
                code={JSON.stringify(
                  {
                    fileName: media().fileName,
                    mimeType: media().mimeType,
                    size: media().size,
                    createdAt: media().createdAt,
                  },
                  null,
                  2,
                )}
              />
            </div>
          )}
        </Show>
        <RunnerResult
          status={runner.state.status()}
          error={runner.state.error()}
        />
      </section>
      <ErrorListSection
        errors={[
          "MEDIA_PICKER_BUSY",
          "MEDIA_PICKER_INVALID_PAYLOAD",
          "MEDIA_PICKER_CANCELLED",
          "MEDIA_PICKER_FAILED",
          "MEDIA_PICKER_UNREADABLE_URI",
        ]}
      />
    </>
  );
};

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};
