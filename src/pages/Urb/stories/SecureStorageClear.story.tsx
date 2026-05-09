import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const SecureStorageClearPlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `await window.urb.send({ name: "secureStorage:clear" });`,
    payloadDescription:
      "Clears all app keys in secure storage. This is intentionally documentation-only in this page.",
    payloadFields: [["payload", "No payload required."]],
    resultFields: [["result", "No payload on success."]],
    recommendation:
      "Keep this in restricted admin/debug flows with explicit user confirmation and telemetry.",
    recommendationCode: `export const clearAllSecureStorage = async () => {
  const confirmed = window.confirm("Clear all secure values?");
  if (!confirmed) return;
  await window.urb.send({ name: "secureStorage:clear" });
};`,
    errors: ["URB_SECURE_STORAGE_WRITE_FAILED"],
  });
