import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const NetworkStatusChangePlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `const unsubscribe = window.urb.on("network:statusChange", (status) => {
  console.log(status.connected, status.type, status.expensive);
});

onCleanup(unsubscribe);`,
    payloadDescription: "Native emits this event when connectivity changes.",
    payloadFields: [
      ["connected", "Whether internet capability is currently available."],
      ["type", "wifi | cellular | ethernet | vpn | none | unknown."],
      ["expensive", "Whether network is metered/expensive."],
    ],
    resultFields: [["unsubscribe", "Call to remove listener."]],
    recommendation:
      "Subscribe once at app shell level and share status through app state.",
    recommendationCode: `export const bindNetworkStatus = (setStatus: (s: unknown) => void) => {
  return window.urb.on("network:statusChange", setStatus);
};`,
    errors: ["(Event stream; no direct command errors)"],
  });
