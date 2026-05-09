import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const IntentOpenForResultPlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `const result = await window.urb.send({
  name: "intent:openForResult",
  payload: {
    target: "shareSheet",
    extras: {
      text: "Shared from URB",
      url: "https://example.com",
    },
  },
});`,
    payloadDescription:
      "Use this when a native flow must return data back into JavaScript. iOS supports shareSheet for result mode.",
    payloadFields: [
      ["target", '"mapLocationPicker" on Android or "shareSheet" on iOS.'],
      ["extras", 'Optional key/value values passed into the native target. For "shareSheet", pass text and/or url.'],
    ],
    resultFields: [
      ["resultCode", '"ok" or "cancelled".'],
      ["extras", 'Result extras normalized to JSON primitives. iOS shareSheet may return "activityType".'],
    ],
    recommendation:
      "Wrap this command in a feature-level helper and map cancellations/errors to app UX states.",
    recommendationCode: `export const shareWithIntent = async () => {
  const result = await window.urb.send({
    name: "intent:openForResult",
    payload: {
      target: "shareSheet",
      extras: { text: "Shared from URB", url: "https://example.com" },
    },
  });
  return result;
};`,
    errors: [
      "INTENT_BUSY",
      "INTENT_INVALID_TARGET",
      "INTENT_INVALID_PAYLOAD",
      "INTENT_ACTIVITY_NOT_FOUND",
      "INTENT_LAUNCH_FAILED",
      "INTENT_CANCELLED",
    ],
  });
