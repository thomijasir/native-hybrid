import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const IntentOpenPlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `window.urb.fire({
  name: "intent:open",
  payload: {
    target: "shareSheet",
    extras: {
      text: "Shared from URB",
      url: "https://example.com",
    },
  },
});`,
    payloadDescription:
      "Use for one-way native navigation where JavaScript does not need a result. iOS supports appSettings and shareSheet.",
    payloadFields: [
      ["target", '"appSettings" | "mapLocationPicker" | "shareSheet".'],
      ["extras", 'Optional extras used by some targets. For "shareSheet", pass text and/or url.'],
    ],
    resultFields: [["result", "Fire command; no response payload."]],
    recommendation:
      "Call from explicit user actions and pair with local status text in UI.",
    recommendationCode: `export const shareFromNative = () => {
  window.urb.fire({
    name: "intent:open",
    payload: {
      target: "shareSheet",
      extras: { text: "Shared from URB", url: "https://example.com" },
    },
  });
};`,
    errors: ["URB_COMMAND_FAILED", "URB_UNKNOWN_COMMAND"],
  });
