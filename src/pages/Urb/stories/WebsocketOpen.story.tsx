import type { Component } from "solid-js";
import type { UrbPlaygroundProps } from "./index";
import { createDocsOnlyPlayground } from "./docsOnly.story";

export const WebsocketOpenPlayground: Component<UrbPlaygroundProps> =
  createDocsOnlyPlayground({
    usageCode: `const socket = await window.urb.websocket.open({
  url: "wss://example.com/socket",
  headers: { authorization: "Bearer <token>" },
  protocols: ["chat-v1"],
});`,
    payloadDescription:
      "Use the high-level websocket helper instead of sending low-level URB websocket commands manually.",
    payloadFields: [
      ["url", "Required websocket URL (ws/wss)."],
      ["headers", "Optional request headers."],
      ["protocols", "Optional subprotocol list."],
    ],
    resultFields: [
      ["socket.id", "Generated socket identifier."],
      ["socket.readyState", "0-3 websocket state value."],
      ["socket.onmessage", "Event callback for text or binary messages."],
    ],
    recommendation:
      "Encapsulate socket lifecycle in a dedicated service that owns reconnect and teardown behavior.",
    recommendationCode: `export const connectSocket = async (url: string) => {
  const socket = await window.urb.websocket.open({ url });
  socket.onmessage = (event) => console.log("message", event);
  socket.onerror = (event) => console.error("error", event);
  return socket;
};`,
    errors: [
      "WEBSOCKET_INVALID_PAYLOAD",
      "URB_INVALID_WEBSOCKET_RESULT",
      "URB_WEBSOCKET_CLOSED",
    ],
  });
