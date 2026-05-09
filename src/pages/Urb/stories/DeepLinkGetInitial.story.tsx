import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const DeepLinkGetInitialPlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `const { url } = await window.urb.send({ name: "deepLink:getInitial" });`,
    payloadDescription: "Read the initial deep link that launched the app.",
    payloadFields: [["payload", "No payload required."]],
    resultFields: [["url", "Initial deep link URL or null."]],
    recommendation:
      "Read once during app startup and route after auth/boot checks.",
    recommendationCode: `export const readInitialDeepLink = async () => {
  const result = await window.urb.send({ name: "deepLink:getInitial" });
  if (result.url) {
    // route using your app router
  }
};`,
    errors: ["URB_UNKNOWN_COMMAND"],
  });
