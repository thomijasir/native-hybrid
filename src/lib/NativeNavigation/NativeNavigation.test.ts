import { describe, expect, it } from "vitest";
import {
  nativeNavigationStateKey,
  readNativeNavigationDirection,
  resolveNativeNavigationCaptureDirection,
  resolveNativeNavigationDirection,
  withNativeNavigationState,
} from "./NativeNavigation.resolver";

describe("resolveNativeNavigationDirection", () => {
  it("uses appear for the initial route", () => {
    expect(
      resolveNativeNavigationDirection({
        initial: true,
        toPathname: "/urb/device%3Ainfo",
      }),
    ).toBe("appear");
  });

  it("uses next from root to a first-level route", () => {
    expect(
      resolveNativeNavigationDirection({
        fromPathname: "/",
        toPathname: "/signup",
      }),
    ).toBe("next");
  });

  it("uses next from URB list to URB detail", () => {
    expect(
      resolveNativeNavigationDirection({
        fromPathname: "/urb",
        toPathname: "/urb/device%3Ainfo",
      }),
    ).toBe("next");
  });

  it("uses back from URB detail to URB list", () => {
    expect(
      resolveNativeNavigationDirection({
        fromPathname: "/urb/device%3Ainfo",
        toPathname: "/urb",
      }),
    ).toBe("back");
  });

  it("uses back when history depth decreases", () => {
    expect(
      resolveNativeNavigationDirection({
        fromHistoryDepth: 4,
        fromPathname: "/signup",
        toHistoryDepth: 3,
        toPathname: "/login",
      }),
    ).toBe("back");
  });

  it("uses replace for replace navigation", () => {
    expect(
      resolveNativeNavigationDirection({
        fromPathname: "/login",
        replace: true,
        toPathname: "/signup",
      }),
    ).toBe("replace");
  });
});

describe("native programmatic navigation metadata", () => {
  it("preserves custom state while tagging string navigation direction", () => {
    expect(withNativeNavigationState({ reason: "api-failed" }, "back")).toEqual(
      {
        reason: "api-failed",
        [nativeNavigationStateKey]: "back",
      },
    );
  });

  it("stores primitive custom state under value while tagging direction", () => {
    expect(withNativeNavigationState("from-login", "next")).toEqual({
      value: "from-login",
      [nativeNavigationStateKey]: "next",
    });
  });

  it("reads explicit navigation direction from tagged state", () => {
    expect(
      readNativeNavigationDirection({
        [nativeNavigationStateKey]: "replace",
      }),
    ).toBe("replace");
  });

  it("maps replace programmatic navigation to replace capture direction", () => {
    expect(
      resolveNativeNavigationCaptureDirection({
        replace: true,
        to: "/login",
      }),
    ).toBe("replace");
  });

  it("lets explicit back override inferred string navigation direction", () => {
    expect(
      resolveNativeNavigationCaptureDirection({
        direction: "back",
        to: "/login",
      }),
    ).toBe("back");
  });

  it("captures negative numeric navigation as back", () => {
    expect(
      resolveNativeNavigationCaptureDirection({
        to: -1,
      }),
    ).toBe("back");
  });
});
