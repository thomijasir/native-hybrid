export type NativeNavigationDirection =
  | "next"
  | "back"
  | "appear"
  | "replace";

export type NativeNavigationTarget = string | number;

export type NativeNavigationResolveInput = {
  fromPathname?: string;
  toPathname: string;
  fromHistoryDepth?: number;
  toHistoryDepth?: number;
  explicitDirection?: NativeNavigationDirection;
  replace?: boolean;
  initial?: boolean;
};

export type NativeNavigationState = Record<string, unknown>;

export type NativeNavigationCaptureInput = {
  direction?: NativeNavigationDirection;
  replace?: boolean;
  to: NativeNavigationTarget;
};

export const nativeNavigationStateKey = "__nativeNavigationDirection";

export const resolveNativeNavigationDirection = ({
  explicitDirection,
  fromHistoryDepth,
  fromPathname,
  initial,
  replace,
  toHistoryDepth,
  toPathname,
}: NativeNavigationResolveInput): NativeNavigationDirection => {
  if (explicitDirection) return explicitDirection;
  if (replace) return "replace";
  if (initial || !fromPathname) return "appear";

  if (
    typeof fromHistoryDepth === "number" &&
    typeof toHistoryDepth === "number" &&
    fromHistoryDepth !== toHistoryDepth
  ) {
    return toHistoryDepth < fromHistoryDepth ? "back" : "next";
  }

  const fromDepth = getNativeRouteDepth(fromPathname);
  const toDepth = getNativeRouteDepth(toPathname);

  if (toDepth < fromDepth) return "back";
  if (toDepth > fromDepth) return "next";

  return normalizePathname(toPathname) === normalizePathname(fromPathname)
    ? "replace"
    : "next";
};

export const getNativeRouteDepth = (path: string): number => {
  const pathname = normalizePathname(path);

  if (pathname === "/") return 0;
  if (pathname === "/login" || pathname === "/signup" || pathname === "/urb") {
    return 1;
  }
  if (/^\/urb\/[^/]+$/.test(pathname)) return 2;

  return Math.max(pathname.split("/").filter(Boolean).length, 1);
};

export const resolveNativeNavigationCaptureDirection = ({
  direction,
  replace,
  to,
}: NativeNavigationCaptureInput): NativeNavigationDirection | undefined => {
  if (direction) return direction;
  if (replace) return "replace";
  if (typeof to === "number" && to < 0) return "back";

  return undefined;
};

export const withNativeNavigationState = (
  state: unknown,
  direction: NativeNavigationDirection | undefined,
) => {
  if (!direction) return state;

  if (isRecord(state)) {
    return {
      ...state,
      [nativeNavigationStateKey]: direction,
    };
  }

  return {
    [nativeNavigationStateKey]: direction,
    value: state,
  };
};

export const readNativeNavigationDirection = (
  state: unknown,
): NativeNavigationDirection | undefined => {
  if (!isRecord(state)) return undefined;

  const value = state[nativeNavigationStateKey];

  return isNativeNavigationDirection(value) ? value : undefined;
};

const isNativeNavigationDirection = (
  value: unknown,
): value is NativeNavigationDirection =>
  value === "next" ||
  value === "back" ||
  value === "appear" ||
  value === "replace";

const isRecord = (value: unknown): value is NativeNavigationState =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const normalizePathname = (path: string): string => {
  const [withoutHash] = path.split("#", 1);
  const [withoutSearch] = withoutHash.split("?", 1);
  const pathname = withoutSearch.startsWith("/")
    ? withoutSearch
    : `/${withoutSearch}`;

  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }

  return pathname || "/";
};
