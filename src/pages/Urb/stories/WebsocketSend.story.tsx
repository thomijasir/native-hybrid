import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const WebsocketSendPlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `socket.send("ping");
socket.send(new Uint8Array([1, 2, 3]));`,
    payloadDescription:
      "Send through the high-level socket handle returned by window.urb.websocket.open.",
    payloadFields: [
      ["body", "string | Blob | ArrayBuffer | ArrayBufferView."],
    ],
    resultFields: [["result", "Resolves when native send is accepted."]],
    recommendation:
      "Centralize serialization and queueing to avoid writes while socket is closing.",
    recommendationCode: `export const sendJson = async (socket: UrbWebSocket, data: unknown) => {
  await socket.send(JSON.stringify(data));
};`,
    errors: ["WEBSOCKET_SEND_FAILED", "URB_WEBSOCKET_CLOSED"],
  });
