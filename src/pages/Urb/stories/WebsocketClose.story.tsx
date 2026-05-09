import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const WebsocketClosePlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `await socket.close(1000, "Normal shutdown");`,
    payloadDescription:
      "Close a websocket handle created by window.urb.websocket.open.",
    payloadFields: [
      ["code", "1000 or custom app code between 3000 and 4999."],
      ["reason", "Optional UTF-8 close reason."],
    ],
    resultFields: [["result", "Resolves when close is accepted."]],
    recommendation:
      "Always close sockets on page/component teardown to avoid leaking native connections.",
    recommendationCode: `onCleanup(() => {
  void socket.close(1000, "Component unmounted");
});`,
    errors: ["WEBSOCKET_CLOSE_FAILED", "URB_WEBSOCKET_CLOSED"],
  });
