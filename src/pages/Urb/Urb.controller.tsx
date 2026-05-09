import { useParams } from "@solidjs/router";
import { createMemo, createSignal, onMount } from "solid-js";

export type UrbDocKind = "send" | "fire" | "event";
export type UrbPlatform = "android" | "ios";

type UrbPlatformSupport = {
  implemented: boolean;
  note?: string;
};

export type UrbDoc = {
  id: string;
  title: string;
  kind: UrbDocKind;
  description: string;
  supported: Record<UrbPlatform, UrbPlatformSupport>;
};

const urbDocs: UrbDoc[] = [
  {
    id: "camera:capture",
    title: "Camera Capture",
    kind: "send",
    description: "Capture a JPEG photo with the native camera.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "media:pick",
    title: "Media Pick",
    kind: "send",
    description: "Pick images or videos from the native media picker.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "document:pick",
    title: "Document Pick",
    kind: "send",
    description: "Pick one or more documents from native storage providers.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "location:current",
    title: "Current Location",
    kind: "send",
    description: "Read the device's current location after permission checks.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "location:pick",
    title: "Pick Location",
    kind: "send",
    description: "Open a native map flow and return a selected coordinate.",
    supported: {
      android: {
        implemented: true,
        note: "Available android and ios",
      },
      ios: {
        implemented: true,
        note: "Available android and ios",
      },
    },
  },
  {
    id: "intent:openForResult",
    title: "Intent Result",
    kind: "send",
    description:
      "Open an allowlisted native destination and wait for a result.",
    supported: {
      android: {
        implemented: true,
        note: "iOS supports shareSheet result mode. Android supports mapLocationPicker result mode.",
      },
      ios: {
        implemented: true,
        note: "iOS supports shareSheet result mode. Android supports mapLocationPicker result mode.",
      },
    },
  },
  {
    id: "permissions:get",
    title: "Get Permissions",
    kind: "send",
    description: "Inspect native permission states mapped to URB names.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "permissions:request",
    title: "Request Permissions",
    kind: "send",
    description: "Request runtime permissions through native UI.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "clipboard:getText",
    title: "Clipboard Get Text",
    kind: "send",
    description: "Read plain text from the system clipboard.",
    supported: {
      android: { implemented: true, note: "Available on iOS and Android." },
      ios: { implemented: true, note: "Available on iOS and Android." },
    },
  },
  {
    id: "clipboard:setText",
    title: "Clipboard Set Text",
    kind: "send",
    description: "Write plain text to the system clipboard.",
    supported: {
      android: { implemented: true, note: "Available on iOS and Android." },
      ios: { implemented: true, note: "Available on iOS and Android." },
    },
  },
  {
    id: "device:info",
    title: "Device Info",
    kind: "send",
    description: "Read app, locale, OS, and device metadata.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "secureStorage:set",
    title: "Secure Storage Set",
    kind: "send",
    description: "Persist a string value in native encrypted storage.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "secureStorage:get",
    title: "Secure Storage Get",
    kind: "send",
    description: "Read a string value from native encrypted storage.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "secureStorage:delete",
    title: "Secure Storage Delete",
    kind: "send",
    description: "Delete one value from native encrypted storage.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "secureStorage:clear",
    title: "Secure Storage Clear",
    kind: "send",
    description: "Clear all app values from native encrypted storage.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "biometrics:getAvailability",
    title: "Biometrics Availability",
    kind: "send",
    description: "Check biometric hardware, support, and enrollment state.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "biometrics:authenticate",
    title: "Biometrics Authenticate",
    kind: "send",
    description: "Ask the user to authenticate with native biometrics.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "deepLink:getInitial",
    title: "Initial Deep Link",
    kind: "send",
    description: "Read the URL that launched the current app session.",
    supported: {
      android: {
        implemented: true,
        note: "Android-only deep link reader in the current native shell.",
      },
      ios: {
        implemented: false,
        note: "Android-only deep link reader in the current native shell.",
      },
    },
  },
  {
    id: "network:getStatus",
    title: "Network Status",
    kind: "send",
    description: "Read current connectivity type and metered status.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "fetch",
    title: "Native Fetch",
    kind: "send",
    description: "Run HTTP requests through the native network stack.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
  {
    id: "websocket:open",
    title: "WebSocket Open",
    kind: "send",
    description: "Open a native WebSocket and create a JS socket handle.",
    supported: {
      android: {
        implemented: true,
        note: "Available on iOS and Android when the host is allowlisted.",
      },
      ios: {
        implemented: true,
        note: "Available on iOS and Android when the host is allowlisted.",
      },
    },
  },
  {
    id: "websocket:send",
    title: "WebSocket Send",
    kind: "send",
    description: "Send text or binary data through a native WebSocket.",
    supported: {
      android: {
        implemented: true,
        note: "Available on iOS and Android when the host is allowlisted.",
      },
      ios: {
        implemented: true,
        note: "Available on iOS and Android when the host is allowlisted.",
      },
    },
  },
  {
    id: "websocket:close",
    title: "WebSocket Close",
    kind: "send",
    description: "Close an active native WebSocket connection.",
    supported: {
      android: {
        implemented: true,
        note: "Available on iOS and Android when the host is allowlisted.",
      },
      ios: {
        implemented: true,
        note: "Available on iOS and Android when the host is allowlisted.",
      },
    },
  },
  {
    id: "toast",
    title: "Toast",
    kind: "fire",
    description: "Show a native Android toast without waiting for a response.",
    supported: {
      android: {
        implemented: true,
        note: "Android-only fire command. iOS does not implement native toast.",
      },
      ios: {
        implemented: false,
        note: "Android-only fire command. iOS does not implement native toast.",
      },
    },
  },
  {
    id: "intent:open",
    title: "Intent Open",
    kind: "fire",
    description:
      "Open an allowlisted native destination without returning data.",
    supported: {
      android: {
        implemented: true,
        note: "iOS supports appSettings and shareSheet. Android supports appSettings and mapLocationPicker.",
      },
      ios: {
        implemented: true,
        note: "iOS supports appSettings and shareSheet. Android supports appSettings and mapLocationPicker.",
      },
    },
  },
  {
    id: "browser:open",
    title: "Browser Open",
    kind: "fire",
    description: "Open a URL in an external or in-app native browser.",
    supported: {
      android: {
        implemented: true,
        note: "Available on iOS and Android for http/https URLs.",
      },
      ios: {
        implemented: true,
        note: "Available on iOS and Android for http/https URLs.",
      },
    },
  },
  {
    id: "deepLink:open",
    title: "Deep Link Open",
    kind: "event",
    description: "Receive deep link URLs while the app is already running.",
    supported: {
      android: {
        implemented: true,
        note: "Android-only deep link event in the current native shell.",
      },
      ios: {
        implemented: false,
        note: "Android-only deep link event in the current native shell.",
      },
    },
  },
  {
    id: "network:statusChange",
    title: "Network Status Change",
    kind: "event",
    description: "Subscribe to native connectivity changes.",
    supported: { android: { implemented: true }, ios: { implemented: true } },
  },
];

export const useUrbController = () => {
  const params = useParams();
  const [query, setQuery] = createSignal("");
  const [currentPlatform, setCurrentPlatform] = createSignal<UrbPlatform>();

  onMount(async () => {
    if (!window.urb.isAvailable()) return;

    try {
      const info = await window.urb.send({ name: "device:info" });
      if (info.platform === "android" || info.platform === "ios") {
        setCurrentPlatform(info.platform);
      }
    } catch {
      setCurrentPlatform(undefined);
    }
  });

  const selectedId = createMemo(() => {
    const id = params.id;
    return id ? decodeURIComponent(id) : undefined;
  });

  const selectedDoc = createMemo(() => {
    const id = selectedId();
    if (!id) return undefined;
    return urbDocs.find((doc) => doc.id === id);
  });

  const filteredDocs = createMemo(() => {
    const search = query().trim().toLowerCase();
    if (!search) return urbDocs;

    return urbDocs.filter((doc) => {
      const supportedPlatforms = (Object.keys(doc.supported) as UrbPlatform[])
        .filter((platform) => doc.supported[platform].implemented)
        .join(" ");

      return (
        doc.id.toLowerCase().includes(search) ||
        doc.title.toLowerCase().includes(search) ||
        doc.description.toLowerCase().includes(search) ||
        supportedPlatforms.includes(search)
      );
    });
  });

  const bridgeStatus = createMemo(() => {
    return window.urb.isAvailable() ? "Connected" : "Web preview";
  });

  return {
    actions: {
      setQuery,
    },
    state: {
      bridgeStatus,
      currentPlatform,
      filteredDocs,
      query,
      selectedDoc,
      selectedId,
      urbDocs,
    },
  };
};
