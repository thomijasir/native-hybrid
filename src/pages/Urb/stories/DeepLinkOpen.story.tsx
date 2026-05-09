import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const DeepLinkOpenPlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `const unsubscribe = window.urb.on("deepLink:open", (event) => {
  console.log(event.url);
});

onCleanup(unsubscribe);`,
    payloadDescription: "Native emits this event when a new deep link arrives.",
    payloadFields: [["event.url", "Incoming deep link URL string."]],
    resultFields: [["unsubscribe", "Call to remove listener."]],
    recommendation:
      "Subscribe in app-level shell and forward events into your navigation domain.",
    recommendationCode: `export const bindDeepLinks = () => {
  return window.urb.on("deepLink:open", ({ url }) => {
    // dispatch url to navigation service
  });
};`,
    errors: ["(Event stream; no direct command errors)"],
  });
