import { afterEach, describe, expect, it, vi } from "vitest";
import type { UrbFetchPayload } from "./Urb.interface";
import {
  serializeFetchPayload,
  serializeWebSocketBody,
  serializeWebSocketOpenPayload,
  transformClipboardGetTextResult,
  transformFetchResult,
  transformWebSocketOpenResult,
} from "./Urb.utils";

const textToBase64 = (value: string) => btoa(value);

const stubRequestId = (id = "socket-1") => {
  Object.defineProperty(globalThis, "crypto", {
    value: {
      randomUUID: vi.fn(() => id),
    },
    configurable: true,
    writable: true,
  });
};

describe("URB utilities", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("validates clipboard getText results", async () => {
    await expect(
      transformClipboardGetTextResult({ text: "Copied" }),
    ).resolves.toEqual({
      text: "Copied",
    });

    await expect(
      transformClipboardGetTextResult({ text: 42 }),
    ).rejects.toMatchObject({
      code: "URB_INVALID_CLIPBOARD_RESULT",
    });
  });

  it("serializes websocket open payloads with normalized headers and fallback id", () => {
    stubRequestId();

    expect(
      serializeWebSocketOpenPayload({
        url: "wss://example.test/socket",
        headers: {
          Authorization: "Bearer token",
        },
        protocols: ["json"],
      }),
    ).toEqual({
      socketId: "socket-1",
      url: "wss://example.test/socket",
      headers: [["Authorization", "Bearer token"]],
      protocols: ["json"],
    });

    expect(
      serializeWebSocketOpenPayload({
        socketId: "explicit-socket",
        url: "wss://example.test/socket",
        headers: [["X-Trace", "abc"]],
      }),
    ).toEqual({
      socketId: "explicit-socket",
      url: "wss://example.test/socket",
      headers: [["X-Trace", "abc"]],
      protocols: [],
    });

    expect(() =>
      serializeWebSocketOpenPayload({
        url: "",
      }),
    ).toThrowError(/requires a URL/);
  });

  it("validates websocket open results", async () => {
    await expect(
      transformWebSocketOpenResult({ socketId: "socket-1" }),
    ).resolves.toEqual({
      socketId: "socket-1",
    });

    await expect(
      transformWebSocketOpenResult({ socketId: "" }),
    ).rejects.toMatchObject({
      code: "URB_INVALID_WEBSOCKET_RESULT",
    });
  });

  it("serializes websocket message bodies", async () => {
    await expect(serializeWebSocketBody("hello")).resolves.toEqual({
      kind: "text",
      value: "hello",
    });
    await expect(serializeWebSocketBody(new Blob(["blob"]))).resolves.toEqual({
      kind: "base64",
      value: textToBase64("blob"),
    });
    await expect(
      serializeWebSocketBody(new TextEncoder().encode("typed")),
    ).resolves.toEqual({
      kind: "base64",
      value: textToBase64("typed"),
    });
    await expect(
      serializeWebSocketBody(new TextEncoder().encode("buffer").buffer),
    ).resolves.toEqual({
      kind: "base64",
      value: textToBase64("buffer"),
    });
  });

  it("serializes fetch payload bodies", async () => {
    await expect(
      serializeFetchPayload({ url: "https://example.test" }),
    ).resolves.toEqual({
      url: "https://example.test",
      method: undefined,
      headers: [],
      body: { kind: "empty" },
    });

    await expect(
      serializeFetchPayload({
        url: "https://example.test",
        method: "POST",
        headers: [["accept", "application/json"]],
        bodyJson: { ok: true },
      }),
    ).resolves.toEqual({
      url: "https://example.test",
      method: "POST",
      headers: [
        ["accept", "application/json"],
        ["content-type", "application/json"],
      ],
      body: {
        kind: "text",
        value: JSON.stringify({ ok: true }),
      },
    });

    await expect(
      serializeFetchPayload({
        url: "https://example.test",
        body: "plain text",
      }),
    ).resolves.toMatchObject({
      body: {
        kind: "text",
        value: "plain text",
      },
    });
    await expect(
      serializeFetchPayload({
        url: "https://example.test",
        body: new Blob(["blob"], { type: "text/plain" }),
      }),
    ).resolves.toMatchObject({
      body: {
        kind: "base64",
        mimeType: "text/plain",
        value: textToBase64("blob"),
      },
    });
    await expect(
      serializeFetchPayload({
        url: "https://example.test",
        body: new TextEncoder().encode("bytes"),
      }),
    ).resolves.toMatchObject({
      body: {
        kind: "base64",
        value: textToBase64("bytes"),
      },
    });
  });

  it("serializes FormData fetch bodies", async () => {
    const formData = new FormData();
    formData.set("title", "Profile");
    formData.set(
      "avatar",
      new File(["image"], "avatar.png", { type: "image/png" }),
    );

    await expect(
      serializeFetchPayload({
        url: "https://example.test/upload",
        body: formData,
      }),
    ).resolves.toEqual({
      url: "https://example.test/upload",
      method: undefined,
      headers: [],
      body: {
        kind: "multipart",
        parts: [
          {
            kind: "text",
            name: "title",
            value: "Profile",
          },
          {
            kind: "file",
            name: "avatar",
            fileName: "avatar.png",
            mimeType: "image/png",
            bodyBase64: textToBase64("image"),
          },
        ],
      },
    });
  });

  it("rejects invalid fetch payloads", async () => {
    await expect(serializeFetchPayload({ url: "" })).rejects.toMatchObject({
      code: "URB_INVALID_FETCH_PAYLOAD",
    });
    await expect(
      serializeFetchPayload({
        url: "https://example.test",
        body: "text",
        bodyJson: { ok: true },
      } as UrbFetchPayload),
    ).rejects.toMatchObject({
      code: "URB_INVALID_FETCH_PAYLOAD",
    });
  });

  it("transforms native fetch results into Response objects", async () => {
    const response = await transformFetchResult({
      status: 201,
      statusText: "Created",
      headers: [["content-type", "text/plain"]],
      bodyBase64: textToBase64("Created body"),
      url: "https://example.test",
    });

    expect(response.status).toBe(201);
    expect(response.statusText).toBe("Created");
    expect(response.headers.get("content-type")).toBe("text/plain");
    await expect(response.text()).resolves.toBe("Created body");
  });

  it("keeps empty-body native fetch statuses empty", async () => {
    const response = await transformFetchResult({
      status: 204,
      statusText: "No Content",
      headers: [],
      bodyBase64: textToBase64("ignored"),
      url: "https://example.test",
    });

    expect(response.status).toBe(204);
    await expect(response.text()).resolves.toBe("");
  });
});
