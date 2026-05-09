import { For, Show, createMemo, createSignal, onCleanup } from "solid-js";
import type { Accessor, Component } from "solid-js";
import { UrbError } from "~/lib/Urb";
import type { CameraCapturePayload, CameraCaptureResult } from "~/lib/Urb";
import { CodeBlock, FieldList, NumberControl } from "../Urb.components";

type CaptureResultView = Omit<CameraCaptureResult, "file"> & {
  previewUrl: string;
  fileSize: string;
};

export type UrbPlaygroundProps = {
  bridgeStatus: Accessor<string>;
};

export const CameraCapturePlayground: Component<UrbPlaygroundProps> = (
  props,
) => {
  const [compressionEnabled, setCompressionEnabled] = createSignal(true);
  const [quality, setQuality] = createSignal(82);
  const [maxWidth, setMaxWidth] = createSignal(1920);
  const [maxHeight, setMaxHeight] = createSignal(1920);
  const [isRunningCapture, setIsRunningCapture] = createSignal(false);
  const [captureError, setCaptureError] = createSignal("");
  const [captureResult, setCaptureResult] = createSignal<CaptureResultView>();
  const [copiedCode, setCopiedCode] = createSignal(false);

  let previewUrl = "";
  let copiedTimeout: number | undefined;

  onCleanup(() => {
    revokePreviewUrl();
    if (copiedTimeout !== undefined) {
      window.clearTimeout(copiedTimeout);
    }
  });

  const cameraPayload = createMemo<CameraCapturePayload>(() => {
    if (!compressionEnabled()) {
      return {
        compression: false,
      };
    }

    return {
      compression: {
        quality: clampNumber(quality(), 1, 100),
        maxWidth: clampNumber(maxWidth(), 1, 8192),
        maxHeight: clampNumber(maxHeight(), 1, 8192),
      },
    };
  });

  const requestJson = createMemo(() => {
    return JSON.stringify(
      {
        name: "camera:capture",
        payload: cameraPayload(),
      },
      null,
      2,
    );
  });

  const sampleCode = createMemo(() => {
    return `const result = await window.urb.send({
  name: "camera:capture",
  payload: ${JSON.stringify(cameraPayload(), null, 2).replace(/\n/g, "\n  ")},
});

console.log(result.file, result.fileName, result.mimeType);`;
  });

  const runCameraCapture = async () => {
    if (!window.urb.isAvailable()) return;

    setCaptureError("");
    setIsRunningCapture(true);

    try {
      const result = await window.urb.send({
        name: "camera:capture",
        payload: cameraPayload(),
      });

      revokePreviewUrl();
      previewUrl = URL.createObjectURL(result.file);
      setCaptureResult({
        fileName: result.fileName,
        mimeType: result.mimeType,
        size: result.size,
        createdAt: result.createdAt,
        previewUrl,
        fileSize: formatFileSize(result.file.size),
      });
    } catch (error) {
      setCaptureError(formatBridgeError(error));
    } finally {
      setIsRunningCapture(false);
    }
  };

  const copySampleCode = async () => {
    if (!navigator.clipboard) return;

    await navigator.clipboard.writeText(sampleCode());
    setCopiedCode(true);
    if (copiedTimeout !== undefined) {
      window.clearTimeout(copiedTimeout);
    }
    copiedTimeout = window.setTimeout(() => setCopiedCode(false), 1600);
  };

  const setQualityFromInput = (value: number) => {
    setQuality(clampNumber(value, 1, 100));
  };

  const setMaxWidthFromInput = (value: number) => {
    setMaxWidth(clampNumber(value, 1, 8192));
  };

  const setMaxHeightFromInput = (value: number) => {
    setMaxHeight(clampNumber(value, 1, 8192));
  };

  const revokePreviewUrl = () => {
    if (!previewUrl) return;
    URL.revokeObjectURL(previewUrl);
    previewUrl = "";
  };

  return (
    <>
      <section class="grid gap-3">
        <h3 class="m-0 text-[18px] font-bold">Usage</h3>
        <CodeBlock code={sampleCode()} />
      </section>

      <section class="grid gap-3 border-y border-[#d9e0ea] py-5">
        <h3 class="m-0 text-[18px] font-bold">Payload</h3>
        <p class="m-0 text-[14px] leading-6 text-[#4b5565]">
          The payload is optional. Compression can be disabled with{" "}
          <code class="rounded bg-[#eef2f7] px-1.5 py-0.5 text-[13px]">
            false
          </code>
          , enabled with{" "}
          <code class="rounded bg-[#eef2f7] px-1.5 py-0.5 text-[13px]">
            true
          </code>
          , or configured with quality and max image dimensions. Native defaults
          are quality <strong>82</strong> and max size{" "}
          <strong>1920x1920</strong>.
        </p>
        <FieldList
          items={[
            ["compression", "boolean | { quality, maxWidth, maxHeight }"],
            ["quality", "1-100 JPEG quality. Default: 82."],
            ["maxWidth", "Maximum output width. Default: 1920."],
            ["maxHeight", "Maximum output height. Default: 1920."],
          ]}
        />
      </section>

      <section class="grid gap-3">
        <h3 class="m-0 text-[18px] font-bold">Result</h3>
        <FieldList
          items={[
            ["file", "Browser File fetched from the native resource URL."],
            ["fileName", "Native-generated JPEG file name."],
            ["mimeType", 'Always "image/jpeg".'],
            ["size", "Native file size in bytes."],
            ["createdAt", "ISO timestamp captured before opening camera."],
          ]}
        />
        <p class="m-0 text-[14px] leading-6 text-[#4b5565]">
          Native returns a temporary resource URL. The JS bridge immediately
          transforms it into a <strong>File</strong>. Use that returned file in
          app code because the native resource is short-lived and one-time
          consumable.
        </p>
      </section>

      <section class="grid gap-4 border-y border-[#d9e0ea] py-5">
        <div class="flex items-center justify-between gap-3">
          <div>
            <h3 class="m-0 text-[18px] font-bold">Playground</h3>
            <p class="m-0 mt-1 text-[13px] text-[#697586]">
              Configure the payload and run inside the native shell.
            </p>
          </div>
          <span class="shrink-0 rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
            {props.bridgeStatus()}
          </span>
        </div>

        <label class="flex items-center justify-between gap-3 border border-[#d9e0ea] bg-white px-4 py-3">
          <span class="text-[14px] font-bold">Compression</span>
          <input
            type="checkbox"
            checked={compressionEnabled()}
            onChange={(event) =>
              setCompressionEnabled(event.currentTarget.checked)
            }
          />
        </label>

        <div class="grid grid-cols-3 gap-3">
          <NumberControl
            label="Quality"
            min={1}
            max={100}
            value={quality()}
            disabled={!compressionEnabled()}
            onInput={setQualityFromInput}
          />
          <NumberControl
            label="Max width"
            min={1}
            max={8192}
            value={maxWidth()}
            disabled={!compressionEnabled()}
            onInput={setMaxWidthFromInput}
          />
          <NumberControl
            label="Max height"
            min={1}
            max={8192}
            value={maxHeight()}
            disabled={!compressionEnabled()}
            onInput={setMaxHeightFromInput}
          />
        </div>

        <div class="grid gap-3">
          <div class="flex items-center justify-between gap-3">
            <p class="m-0 text-[13px] font-bold uppercase text-[#697586]">
              Request JSON
            </p>
            <button
              type="button"
              class="h-8 rounded-lg border border-[#0b2f57] px-3 text-[12px] font-bold text-[#0b2f57] disabled:opacity-50"
              disabled={!navigator.clipboard}
              onClick={copySampleCode}>
              {copiedCode() ? "Copied" : "Copy code"}
            </button>
          </div>
          <CodeBlock code={requestJson()} />
        </div>

        <button
          type="button"
          class="h-12 rounded-lg bg-[#0b2f57] text-[15px] font-bold text-white disabled:opacity-50"
          disabled={!window.urb.isAvailable() || isRunningCapture()}
          onClick={runCameraCapture}>
          {isRunningCapture()
            ? "Opening camera"
            : window.urb.isAvailable()
              ? "Run capture"
              : "Run capture unavailable"}
        </button>

        <Show when={!window.urb.isAvailable()}>
          <p class="m-0 text-[13px] leading-5 text-[#697586]">
            Live capture is disabled in web preview because the native Android
            bridge is not connected.
          </p>
        </Show>

        <Show when={captureError()}>
          <p class="m-0 rounded-lg border border-[#f2b8b5] bg-[#fff1f0] px-4 py-3 text-[13px] font-bold text-[#c2413b]">
            {captureError()}
          </p>
        </Show>

        <Show when={captureResult()}>
          {(result) => (
            <div class="grid gap-3 border border-[#d9e0ea] bg-white p-4">
              <img
                src={result().previewUrl}
                alt="Captured camera result"
                class="aspect-4/3 w-full object-cover"
              />
              <div class="grid gap-1 text-[13px] leading-5 text-[#4b5565]">
                <p class="m-0 font-bold text-[#111827]">{result().fileName}</p>
                <p class="m-0">
                  {result().mimeType} · {result().fileSize}
                </p>
                <p class="m-0">{result().createdAt}</p>
              </div>
              <CodeBlock
                code={JSON.stringify(
                  {
                    fileName: result().fileName,
                    mimeType: result().mimeType,
                    size: result().size,
                    createdAt: result().createdAt,
                  },
                  null,
                  2,
                )}
              />
            </div>
          )}
        </Show>
      </section>

      <section class="grid gap-3">
        <h3 class="m-0 text-[18px] font-bold">Likely errors</h3>
        <div class="flex flex-wrap gap-2">
          <For
            each={[
              "URB_UNAVAILABLE",
              "CAMERA_BUSY",
              "CAMERA_PERMISSION_DENIED",
              "CAMERA_FAILED",
              "CAMERA_CANCELLED",
              "CAMERA_UNREADABLE_IMAGE",
              "URB_INVALID_CAMERA_RESULT",
              "URB_RESOURCE_FETCH_FAILED",
            ]}>
            {(error) => (
              <code class="rounded bg-[#eef2f7] px-2 py-1 text-[12px] font-bold text-[#364152]">
                {error}
              </code>
            )}
          </For>
        </div>
      </section>
    </>
  );
};

const clampNumber = (value: number, min: number, max: number) => {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(Math.round(value), min), max);
};

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const formatBridgeError = (error: unknown) => {
  if (error instanceof UrbError) {
    return `${error.code}: ${error.message}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Native bridge failed";
};
