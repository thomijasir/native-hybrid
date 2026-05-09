import { A, useNavigate } from "@solidjs/router";
import {
  For,
  Show,
  children,
  createEffect,
  createSignal,
  onCleanup,
  onMount,
  splitProps,
  untrack,
} from "solid-js";
import type {
  AnchorProps,
  NavigateOptions,
  RouteSectionProps,
} from "@solidjs/router";
import type { Component, JSX } from "solid-js";
import {
  readNativeNavigationDirection,
  resolveNativeNavigationCaptureDirection,
  resolveNativeNavigationDirection,
  type NativeNavigationDirection,
  withNativeNavigationState,
} from "./NativeNavigation.resolver";

export {
  getNativeRouteDepth,
  nativeNavigationStateKey,
  readNativeNavigationDirection,
  resolveNativeNavigationCaptureDirection,
  resolveNativeNavigationDirection,
  type NativeNavigationDirection,
  withNativeNavigationState,
} from "./NativeNavigation.resolver";

type NativeNavigationSnapshot = {
  pathname: string;
  historyDepth?: number;
};

type NativeNavigationScreen = {
  id: string;
  key: string;
  content?: JSX.Element;
  direction: NativeNavigationDirection;
  phase: "enter" | "exit";
};

export type NativeNavigateOptions = Partial<NavigateOptions> & {
  direction?: NativeNavigationDirection;
};

export type NativeLinkProps = AnchorProps & {
  navDirection?: NativeNavigationDirection;
};

const transitionDurationMs = 360;

let screenId = 0;
let activeRouteKey = "";
let lastRenderedScreen: NativeNavigationScreen | undefined;
let lastSnapshot: NativeNavigationSnapshot | undefined;
let pendingSnapshotScreen: NativeNavigationScreen | undefined;
let snapshotCleanupTimer: ReturnType<typeof setTimeout> | undefined;

export const NativeNavigationRoot: Component<RouteSectionProps> = (props) => {
  const resolvedChildren = children(() => props.children);
  const [screens, setScreens] = createSignal<NativeNavigationScreen[]>([]);
  let cleanupTimer: ReturnType<typeof setTimeout> | undefined;

  onMount(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.altKey ||
        event.ctrlKey ||
        event.shiftKey
      ) {
        return;
      }

      const anchor = event
        .composedPath()
        .find(
          (node): node is HTMLAnchorElement =>
            node instanceof HTMLAnchorElement,
        );

      if (!anchor || !anchor.hasAttribute("link")) return;

      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin) return;

      const explicitDirection = readNativeNavigationDirection(
        anchor.getAttribute("state")
          ? JSON.parse(anchor.getAttribute("state") ?? "{}")
          : undefined,
      );
      const toPathname = url.hash.startsWith("#")
        ? url.hash.slice(1) || "/"
        : url.pathname;

      captureCurrentNavigationScreen(
        explicitDirection ??
          resolveNativeNavigationDirection({
            fromPathname: lastSnapshot?.pathname,
            toPathname,
            fromHistoryDepth: lastSnapshot?.historyDepth,
            replace: anchor.hasAttribute("replace"),
          }),
      );
    };
    const handleHashChange = () => {
      const toPathname = window.location.hash.slice(1) || "/";
      const direction = resolveNativeNavigationDirection({
        fromPathname: lastSnapshot?.pathname,
        toPathname,
        fromHistoryDepth: lastSnapshot?.historyDepth,
        toHistoryDepth: readHistoryDepth(),
      });

      captureCurrentNavigationScreen(direction);
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("hashchange", handleHashChange, true);
    onCleanup(() => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("hashchange", handleHashChange, true);
    });
  });

  createEffect(() => {
    const routeKey = [
      props.location.key,
      props.location.pathname,
      props.location.search,
      props.location.hash,
    ].join(":");

    const nextSnapshot: NativeNavigationSnapshot = {
      pathname: props.location.pathname,
      historyDepth: readHistoryDepth(),
    };
    const direction = resolveNativeNavigationDirection({
      fromPathname: lastSnapshot?.pathname,
      toPathname: nextSnapshot.pathname,
      fromHistoryDepth: lastSnapshot?.historyDepth,
      toHistoryDepth: nextSnapshot.historyDepth,
      explicitDirection: readNativeNavigationDirection(props.location.state),
      initial: !lastSnapshot,
    });
    const currentScreen =
      untrack(screens).find((screen) => screen.phase === "enter") ??
      pendingSnapshotScreen ??
      lastRenderedScreen;
    const nextScreen: NativeNavigationScreen = {
      id: nextScreenId(),
      key: routeKey,
      direction,
      phase: "enter",
    };

    if (routeKey === activeRouteKey && untrack(screens).length > 0) {
      lastRenderedScreen = nextScreen;
      lastSnapshot = nextSnapshot;
      return;
    }

    if (cleanupTimer) {
      clearTimeout(cleanupTimer);
      cleanupTimer = undefined;
    }

    if (!currentScreen || currentScreen.key === routeKey) {
      setScreens([nextScreen]);
    } else {
      const exitingScreen: NativeNavigationScreen = {
        ...currentScreen,
        id: nextScreenId(),
        direction,
        phase: "exit",
      };

      pendingSnapshotScreen = undefined;
      setScreens([exitingScreen, nextScreen]);
      cleanupTimer = setTimeout(() => {
        setScreens((current) =>
          current.filter((screen) => screen.id !== exitingScreen.id),
        );
      }, transitionDurationMs);
    }

    activeRouteKey = routeKey;
    lastRenderedScreen = nextScreen;
    lastSnapshot = nextSnapshot;
  });

  return (
    <div class="native-nav" data-native-navigation="">
      <For each={screens()}>
        {(screen) => (
          <section
            class={screenClass(screen, screens().length)}
            data-native-navigation-direction={screen.direction}
            data-native-navigation-phase={screen.phase}>
            <Show when={screen.content} fallback={resolvedChildren()}>
              {(content) => content()}
            </Show>
          </section>
        )}
      </For>
    </div>
  );
};

export const NativeLink: Component<NativeLinkProps> = (props) => {
  const [local, rest] = splitProps(props, [
    "href",
    "navDirection",
    "onClick",
    "replace",
    "state",
  ]);
  const direction = () =>
    local.navDirection ?? (local.replace ? "replace" : undefined);
  const inferredDirection = () =>
    direction() ??
    resolveNativeNavigationDirection({
      fromPathname: lastSnapshot?.pathname,
      toPathname: local.href,
      fromHistoryDepth: lastSnapshot?.historyDepth,
    });

  return (
    <A
      {...rest}
      href={local.href}
      onClick={(event) => {
        captureCurrentNavigationScreen(inferredDirection());
        if (typeof local.onClick === "function") {
          local.onClick(event);
        }
      }}
      replace={local.replace}
      state={withNativeNavigationState(local.state, direction())}
    />
  );
};

export const useNativeNavigate = () => {
  const navigate = useNavigate();

  /**
   * Programmatic redirects should go through this helper so code-driven route
   * changes use the same native transition metadata as <NativeLink>.
   *
   * Examples:
   * - API failure: navigate("/login", { direction: "back", replace: true })
   * - Success path: navigate("/urb", { direction: "next" })
   * - History back: navigate(-1, { direction: "back" })
   */
  return (to: string | number, options: NativeNavigateOptions = {}) => {
    const { direction, state, ...navigateOptions } = options;
    const captureDirection = resolveNativeNavigationCaptureDirection({
      direction,
      replace: navigateOptions.replace,
      to,
    });

    captureCurrentNavigationScreen(captureDirection);

    if (typeof to === "number") {
      navigate(to);
      return;
    }

    const resolvedDirection =
      direction ?? (navigateOptions.replace ? "replace" : undefined);

    navigate(to, {
      ...navigateOptions,
      state: withNativeNavigationState(state, resolvedDirection),
    });
  };
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const readHistoryDepth = (): number | undefined => {
  if (typeof window === "undefined") return undefined;

  const state = window.history.state;

  return isRecord(state) && typeof state._depth === "number"
    ? state._depth
    : undefined;
};

const nextScreenId = () => `native-nav-screen-${++screenId}`;

const captureCurrentNavigationScreen = (
  direction: NativeNavigationDirection | undefined = "next",
) => {
  if (typeof document === "undefined") return;

  const currentScreen = document.querySelector<HTMLElement>(
    ".native-nav__screen--enter",
  );

  if (!currentScreen) return;

  removeSnapshotOverlay();
  mountSnapshotOverlay(currentScreen, direction);

  pendingSnapshotScreen = {
    id: nextScreenId(),
    key: activeRouteKey,
    content: Array.from(currentScreen.childNodes).map((node) =>
      node.cloneNode(true),
    ),
    direction: "next",
    phase: "enter",
  };
};

const mountSnapshotOverlay = (
  source: HTMLElement,
  direction: NativeNavigationDirection,
) => {
  const overlay = document.createElement("section");
  overlay.className = [
    "native-nav__snapshot",
    "native-nav__screen",
    "native-nav__screen--exit",
    `native-nav__screen--${direction}`,
    `native-nav__snapshot--${direction}`,
  ].join(" ");
  overlay.setAttribute("aria-hidden", "true");
  overlay.setAttribute("data-native-navigation-snapshot", "");

  for (const node of source.childNodes) {
    overlay.appendChild(node.cloneNode(true));
  }

  document.body.appendChild(overlay);
  snapshotCleanupTimer = setTimeout(
    removeSnapshotOverlay,
    transitionDurationMs,
  );
};

const removeSnapshotOverlay = () => {
  if (snapshotCleanupTimer) {
    clearTimeout(snapshotCleanupTimer);
    snapshotCleanupTimer = undefined;
  }

  document
    .querySelectorAll("[data-native-navigation-snapshot]")
    .forEach((node) => node.remove());
};

const screenClass = (
  screen: NativeNavigationScreen,
  screenCount: number,
): string =>
  [
    "native-nav__screen",
    `native-nav__screen--${screen.phase}`,
    `native-nav__screen--${screen.direction}`,
    screenCount > 1
      ? "native-nav__screen--stacked"
      : "native-nav__screen--single",
  ].join(" ");
