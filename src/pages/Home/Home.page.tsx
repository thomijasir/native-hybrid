import { For } from "solid-js";
import type { Component } from "solid-js";
import { SafeAreaLayout } from "~/layouts";
import { NativeLink } from "~/lib/NativeNavigation";
import { useHomeController as useController } from "./Home.controller";

export const HomePage: Component = () => {
  const { actions, state } = useController();

  return (
    <SafeAreaLayout
      class="overflow-hidden bg-[#f5f7fa] text-[#111827]"
      contentClass="flex w-full flex-col">
      <header class="safe-area-pt bg-[#071c33] px-5 pb-6 text-white">
        <div class="mb-6 flex items-center justify-between">
          <NativeLink href="/" class="grid gap-0.5">
            <span class="text-[11px] font-semibold uppercase text-[#9fb8d0]">
              UOB
            </span>
            <span class="text-[18px] font-bold leading-none">Private Bank</span>
          </NativeLink>
          <NativeLink
            href="/urb"
            class="inline-flex h-10 items-center justify-center rounded-full bg-white/10 px-4 text-[14px] font-semibold text-white">
            Login
          </NativeLink>
        </div>

        <section aria-label="Portfolio overview" class="grid gap-5">
          <div>
            <p class="m-0 text-[13px] font-medium text-[#b9ccdd]">
              Total portfolio value
            </p>
            <h1 class="m-0 mt-2 text-[38px] font-semibold leading-none">
              $8.42M
            </h1>
          </div>

          <div class="flex items-end justify-between border-t border-white/10 pt-4">
            <div>
              <p class="m-0 text-[12px] font-medium uppercase text-[#9fb8d0]">
                Today P/L
              </p>
              <p class="m-0 mt-1 text-[20px] font-semibold text-[#48d597]">
                +$42,185
              </p>
            </div>
            <div class="text-right">
              <p class="m-0 text-[12px] font-medium uppercase text-[#9fb8d0]">
                Exposure
              </p>
              <p class="m-0 mt-1 text-[20px] font-semibold">68%</p>
            </div>
          </div>
        </section>
      </header>

      <section class="grid grid-cols-3 border-b border-[#d9e0ea] bg-white px-5 py-4 text-center">
        <div>
          <p class="m-0 text-[11px] font-semibold uppercase text-[#697586]">
            Orders
          </p>
          <p class="m-0 mt-1 text-[18px] font-bold">18</p>
        </div>
        <div class="border-x border-[#e5eaf1]">
          <p class="m-0 text-[11px] font-semibold uppercase text-[#697586]">
            Filled
          </p>
          <p class="m-0 mt-1 text-[18px] font-bold">94%</p>
        </div>
        <div>
          <p class="m-0 text-[11px] font-semibold uppercase text-[#697586]">
            Latency
          </p>
          <p class="m-0 mt-1 text-[18px] font-bold">12ms</p>
        </div>
      </section>

      <section class="flex-1 overflow-y-auto px-5 pb-28 pt-5">
        <div class="mb-6 flex gap-3">
          <button
            type="button"
            class="h-12 flex-1 rounded-full bg-[#0b2f57] text-[15px] font-bold text-white"
            onClick={actions.handleClick}>
            {state.isLoading() ? "Refreshing" : "Refresh"}
          </button>
          <NativeLink
            href="/signup"
            class="inline-flex h-12 flex-1 items-center justify-center rounded-full border border-[#0b2f57] text-[15px] font-bold text-[#0b2f57]">
            Open account
          </NativeLink>
        </div>

        <div class="mb-7 border-y border-[#d9e0ea] py-4">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="m-0 text-[18px] font-bold">Native bridge</h2>
            <span class="text-[13px] font-semibold text-[#697586]">
              {window.urb.isAvailable() ? "Connected" : "Web preview"}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <button
              type="button"
              class="h-12 rounded-full border border-[#0b2f57] text-[14px] font-bold text-[#0b2f57]"
              onClick={actions.showNativeToast}>
              Show toast
            </button>
            <button
              type="button"
              class="h-12 rounded-full bg-[#0b2f57] text-[14px] font-bold text-white disabled:opacity-60"
              disabled={state.isTakingPicture()}
              onClick={actions.takePicture}>
              {state.isTakingPicture() ? "Opening" : "Take picture"}
            </button>
          </div>

          {state.cameraFileName() && (
            <div class="mt-4 text-[13px] leading-5 text-[#4b5565]">
              <p class="m-0 font-bold text-[#111827]">
                {state.cameraFileName()}
              </p>
              <p class="m-0 mt-0.5">{state.cameraFileSize()}</p>
            </div>
          )}

          {state.bridgeError() && (
            <p class="m-0 mt-4 text-[13px] leading-5 text-[#c2413b]">
              {state.bridgeError()}
            </p>
          )}

          <div class="mt-5 border-t border-[#d9e0ea] pt-4">
            <div class="mb-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                class="h-12 rounded-full border border-[#0b2f57] text-[14px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isPickingMedia()}
                onClick={actions.pickMedia}>
                {state.isPickingMedia() ? "Opening" : "Pick media"}
              </button>
              <button
                type="button"
                class="h-12 rounded-full bg-[#0b2f57] text-[14px] font-bold text-white disabled:opacity-60"
                disabled={state.isPickingDocument()}
                onClick={actions.pickDocument}>
                {state.isPickingDocument() ? "Opening" : "Pick document"}
              </button>
            </div>

            {state.pickedFile() && (
              <div class="mb-4 text-[13px] leading-5 text-[#4b5565]">
                <p class="m-0 truncate font-bold text-[#111827]">
                  {state.pickedFile()?.fileName}
                </p>
                <p class="m-0 mt-0.5">
                  {state.pickedFile()?.mimeType} ·{" "}
                  {formatFileSize(state.pickedFile()?.file.size ?? 0)}
                </p>
              </div>
            )}

            <div class="mb-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                class="h-12 rounded-full border border-[#0b2f57] text-[14px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isGettingLocation()}
                onClick={actions.getCurrentLocation}>
                {state.isGettingLocation() ? "Locating" : "Get location"}
              </button>
              <button
                type="button"
                class="h-12 rounded-full bg-[#0b2f57] text-[14px] font-bold text-white disabled:opacity-60"
                disabled={state.isPickingLocation()}
                onClick={actions.pickLocation}>
                {state.isPickingLocation() ? "Opening" : "Pick location"}
              </button>
            </div>

            {(state.currentLocation() || state.pickedLocation()) && (
              <div class="mb-4 text-[13px] leading-5 text-[#4b5565]">
                {state.currentLocation() && (
                  <p class="m-0">
                    <span class="font-bold text-[#111827]">Current:</span>{" "}
                    {formatCoordinate(state.currentLocation()?.latitude)} /{" "}
                    {formatCoordinate(state.currentLocation()?.longitude)} ·{" "}
                    {state.currentLocation()?.provider}
                  </p>
                )}
                {state.pickedLocation() && (
                  <p class="m-0 mt-1">
                    <span class="font-bold text-[#111827]">Picked:</span>{" "}
                    {formatCoordinate(state.pickedLocation()?.latitude)} /{" "}
                    {formatCoordinate(state.pickedLocation()?.longitude)}
                  </p>
                )}
              </div>
            )}

            <div class="mb-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                class="h-12 rounded-full border border-[#0b2f57] text-[14px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isOpeningAppSettings()}
                onClick={actions.openAppSettings}>
                {state.isOpeningAppSettings() ? "Opening" : "Open settings"}
              </button>
              <button
                type="button"
                class="h-12 rounded-full bg-[#0b2f57] text-[14px] font-bold text-white disabled:opacity-60"
                disabled={state.isOpeningNativeIntent()}
                onClick={actions.openNativePickerIntent}>
                {state.isOpeningNativeIntent() ? "Opening" : "Open native flow"}
              </button>
            </div>

            {(state.intentStatus() || state.intentResult()) && (
              <div class="mb-4 text-[13px] leading-5 text-[#4b5565]">
                {state.intentStatus() && (
                  <p class="m-0 font-bold text-[#111827]">
                    {state.intentStatus()}
                  </p>
                )}
                {state.intentResult() && (
                  <p class="m-0 mt-1">
                    {state.intentResult()?.resultCode} ·{" "}
                    {formatIntentExtras(state.intentResult()?.extras)}
                  </p>
                )}
              </div>
            )}

            <div class="mb-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                class="h-12 rounded-full border border-[#0b2f57] text-[14px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isOpeningExternalBrowser()}
                onClick={actions.openExternalBrowser}>
                {state.isOpeningExternalBrowser() ? "Opening" : "Open link"}
              </button>
              <button
                type="button"
                class="h-12 rounded-full bg-[#0b2f57] text-[14px] font-bold text-white disabled:opacity-60"
                disabled={state.isOpeningInAppBrowser()}
                onClick={actions.openInAppBrowser}>
                {state.isOpeningInAppBrowser() ? "Opening" : "Open in app"}
              </button>
            </div>

            {state.browserStatus() && (
              <p class="m-0 mb-4 text-[13px] font-bold text-[#111827]">
                {state.browserStatus()}
              </p>
            )}

            <div class="grid grid-cols-2 gap-3">
              <button
                type="button"
                class="h-12 rounded-full border border-[#0b2f57] text-[14px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isCheckingPermissions()}
                onClick={actions.checkPermissions}>
                {state.isCheckingPermissions()
                  ? "Checking"
                  : "Check permissions"}
              </button>
              <button
                type="button"
                class="h-12 rounded-full bg-[#0b2f57] text-[14px] font-bold text-white disabled:opacity-60"
                disabled={state.isRequestingPermissions()}
                onClick={actions.requestDemoPermissions}>
                {state.isRequestingPermissions()
                  ? "Requesting"
                  : "Request demo"}
              </button>
            </div>

            {state.permissions().length > 0 && (
              <div class="mt-4 divide-y divide-[#e0e6ef] border-y border-[#d9e0ea]">
                <For each={state.permissions()}>
                  {(permission) => (
                    <div class="flex items-center justify-between gap-3 py-3 text-[13px]">
                      <div class="min-w-0">
                        <p class="m-0 truncate font-bold text-[#111827]">
                          {permission.name}
                        </p>
                        <p class="m-0 mt-0.5 text-[#697586]">
                          {permission.androidPermissions.length} Android
                          permission
                          {permission.androidPermissions.length === 1
                            ? ""
                            : "s"}
                        </p>
                      </div>
                      <span class="shrink-0 rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
                        {permission.status}
                      </span>
                    </div>
                  )}
                </For>
              </div>
            )}
          </div>

          <div class="mt-5 border-t border-[#d9e0ea] pt-4">
            <div class="mb-3 grid grid-cols-3 gap-2">
              <button
                type="button"
                class="h-11 rounded-full border border-[#0b2f57] text-[13px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isSavingSecureStorage()}
                onClick={actions.saveSecureStorageDemoValue}>
                {state.isSavingSecureStorage() ? "Saving" : "Save"}
              </button>
              <button
                type="button"
                class="h-11 rounded-full border border-[#0b2f57] text-[13px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isReadingSecureStorage()}
                onClick={actions.readSecureStorageDemoValue}>
                {state.isReadingSecureStorage() ? "Reading" : "Read"}
              </button>
              <button
                type="button"
                class="h-11 rounded-full bg-[#0b2f57] text-[13px] font-bold text-white disabled:opacity-60"
                disabled={state.isDeletingSecureStorage()}
                onClick={actions.deleteSecureStorageDemoValue}>
                {state.isDeletingSecureStorage() ? "Deleting" : "Delete"}
              </button>
            </div>

            {(state.secureStorageStatus() || state.secureStorageValue()) && (
              <div class="mb-4 text-[13px] leading-5 text-[#4b5565]">
                {state.secureStorageStatus() && (
                  <p class="m-0 font-bold text-[#111827]">
                    {state.secureStorageStatus()}
                  </p>
                )}
                {state.secureStorageValue() && (
                  <p class="m-0 mt-0.5 wrap-break-word">
                    {state.secureStorageValue()}
                  </p>
                )}
              </div>
            )}

            <div class="mb-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                class="h-12 rounded-full border border-[#0b2f57] text-[14px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isCheckingBiometrics()}
                onClick={actions.checkBiometricsAvailability}>
                {state.isCheckingBiometrics() ? "Checking" : "Check biometric"}
              </button>
              <button
                type="button"
                class="h-12 rounded-full bg-[#0b2f57] text-[14px] font-bold text-white disabled:opacity-60"
                disabled={state.isAuthenticatingBiometrics()}
                onClick={actions.authenticateWithBiometrics}>
                {state.isAuthenticatingBiometrics()
                  ? "Opening"
                  : "Authenticate"}
              </button>
            </div>

            {state.biometricsStatus() && (
              <p class="m-0 mb-4 text-[13px] font-bold text-[#111827]">
                {state.biometricsStatus()}
              </p>
            )}

            <div class="divide-y divide-[#e0e6ef] border-y border-[#d9e0ea] text-[13px] leading-5">
              <div class="py-3">
                <div class="flex items-center justify-between gap-3">
                  <p class="m-0 text-[12px] font-bold uppercase text-[#697586]">
                    Device
                  </p>
                  <button
                    type="button"
                    class="h-8 shrink-0 rounded-full border border-[#0b2f57] px-3 text-[12px] font-bold text-[#0b2f57] disabled:opacity-60"
                    disabled={state.isReadingDeviceInfo()}
                    onClick={actions.getDeviceInfo}>
                    {state.isReadingDeviceInfo() ? "Reading" : "Device info"}
                  </button>
                </div>
                {state.deviceInfo() && (
                  <div class="mt-2 grid gap-1 text-[#4b5565]">
                    <p class="m-0">
                      {state.deviceInfo()?.platform} ·{" "}
                      {state.deviceInfo()?.osName}{" "}
                      {state.deviceInfo()?.osVersion} · API{" "}
                      {state.deviceInfo()?.sdkInt}
                    </p>
                    <p class="m-0">
                      {state.deviceInfo()?.manufacturer}{" "}
                      {state.deviceInfo()?.model} · {state.deviceInfo()?.brand}/
                      {state.deviceInfo()?.device}
                    </p>
                    <p class="m-0">
                      {state.deviceInfo()?.appId} · v
                      {state.deviceInfo()?.appVersionName} (
                      {state.deviceInfo()?.appVersionCode}) ·{" "}
                      {state.deviceInfo()?.buildType}
                    </p>
                    <p class="m-0">
                      {state.deviceInfo()?.locale} ·{" "}
                      {state.deviceInfo()?.timeZone}
                    </p>
                  </div>
                )}
              </div>
              <div class="py-3">
                <p class="m-0 text-[12px] font-bold uppercase text-[#697586]">
                  Deep links
                </p>
                <p class="m-0 mt-1 wrap-break-word text-[#4b5565]">
                  Initial: {state.initialDeepLink() || "None"}
                </p>
                <p class="m-0 mt-1 wrap-break-word text-[#4b5565]">
                  Latest: {state.latestDeepLink() || "None"}
                </p>
              </div>
              <div class="py-3">
                <div class="flex items-center justify-between gap-3">
                  <p class="m-0 text-[12px] font-bold uppercase text-[#697586]">
                    Network
                  </p>
                  <button
                    type="button"
                    class="h-8 shrink-0 rounded-full border border-[#0b2f57] px-3 text-[12px] font-bold text-[#0b2f57] disabled:opacity-60"
                    disabled={state.isReadingNetwork()}
                    onClick={actions.getNetworkStatus}>
                    {state.isReadingNetwork() ? "Reading" : "Refresh"}
                  </button>
                </div>
                <p class="m-0 mt-1 text-[#4b5565]">
                  {formatNetworkStatus(state.networkStatus())}
                </p>
              </div>
            </div>
          </div>

          <div class="mt-5 border-t border-[#d9e0ea] pt-4">
            <div class="mb-3 flex items-center justify-between gap-3">
              <div>
                <h3 class="m-0 text-[15px] font-bold">URB fetch demo</h3>
                <p class="m-0 mt-0.5 text-[12px] text-[#697586]">
                  jsonplaceholder.typicode.com
                </p>
              </div>
              <span class="shrink-0 rounded-full bg-[#eef2f7] px-3 py-1 text-[12px] font-bold text-[#364152]">
                Native
              </span>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <button
                type="button"
                class="h-12 rounded-full border border-[#0b2f57] text-[14px] font-bold text-[#0b2f57] disabled:opacity-60"
                disabled={state.isFetchingDemoGet()}
                onClick={actions.runDemoGetFetch}>
                {state.isFetchingDemoGet() ? "Loading" : "Demo GET"}
              </button>
              <button
                type="button"
                class="h-12 rounded-full bg-[#0b2f57] text-[14px] font-bold text-white disabled:opacity-60"
                disabled={state.isFetchingDemoPost()}
                onClick={actions.runDemoPostFetch}>
                {state.isFetchingDemoPost() ? "Sending" : "Demo POST"}
              </button>
            </div>

            {(state.demoGetResult() || state.demoPostResult()) && (
              <div class="mt-4 divide-y divide-[#e0e6ef] border-y border-[#d9e0ea] text-[13px] leading-5">
                {state.demoGetResult() && (
                  <div class="py-3">
                    <p class="m-0 text-[12px] font-bold uppercase text-[#697586]">
                      GET /posts/1
                    </p>
                    <p class="m-0 mt-1 font-bold text-[#111827]">
                      #{state.demoGetResult()?.id}{" "}
                      {state.demoGetResult()?.title}
                    </p>
                    <p class="m-0 mt-1 line-clamp-2 text-[#4b5565]">
                      {state.demoGetResult()?.body}
                    </p>
                  </div>
                )}

                {state.demoPostResult() && (
                  <div class="py-3">
                    <p class="m-0 text-[12px] font-bold uppercase text-[#697586]">
                      POST /posts
                    </p>
                    <p class="m-0 mt-1 font-bold text-[#111827]">
                      Created #{state.demoPostResult()?.id}
                    </p>
                    <p class="m-0 mt-1 text-[#4b5565]">
                      {state.demoPostResult()?.title}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div class="mb-4 flex items-center justify-between">
          <h2 class="m-0 text-[18px] font-bold">Watchlist</h2>
          <span class="text-[13px] font-semibold text-[#0b2f57]">Live</span>
        </div>

        <div class="divide-y divide-[#e0e6ef] border-y border-[#d9e0ea]">
          <div class="flex items-center justify-between py-4">
            <div>
              <p class="m-0 text-[16px] font-bold">AAPL</p>
              <p class="m-0 mt-0.5 text-[13px] text-[#697586]">Apple Inc.</p>
            </div>
            <div class="text-right">
              <p class="m-0 text-[16px] font-bold">$213.92</p>
              <p class="m-0 mt-0.5 text-[13px] font-semibold text-[#0b8f5a]">
                +1.24%
              </p>
            </div>
          </div>
          <div class="flex items-center justify-between py-4">
            <div>
              <p class="m-0 text-[16px] font-bold">NVDA</p>
              <p class="m-0 mt-0.5 text-[13px] text-[#697586]">NVIDIA Corp.</p>
            </div>
            <div class="text-right">
              <p class="m-0 text-[16px] font-bold">$181.44</p>
              <p class="m-0 mt-0.5 text-[13px] font-semibold text-[#0b8f5a]">
                +2.08%
              </p>
            </div>
          </div>
          <div class="flex items-center justify-between py-4">
            <div>
              <p class="m-0 text-[16px] font-bold">TSLA</p>
              <p class="m-0 mt-0.5 text-[13px] text-[#697586]">Tesla Inc.</p>
            </div>
            <div class="text-right">
              <p class="m-0 text-[16px] font-bold">$274.10</p>
              <p class="m-0 mt-0.5 text-[13px] font-semibold text-[#c2413b]">
                -0.74%
              </p>
            </div>
          </div>
        </div>
      </section>
    </SafeAreaLayout>
  );
};

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const formatCoordinate = (value?: number) => {
  return typeof value === "number" ? value.toFixed(6) : "0.000000";
};

const formatIntentExtras = (
  extras?: Record<string, string | number | boolean | null>,
) => {
  if (!extras) return "No extras";

  const entries = Object.entries(extras);
  if (entries.length === 0) return "No extras";

  return entries
    .map(([key, value]) => `${key}: ${value === null ? "null" : String(value)}`)
    .join(", ");
};

const formatNetworkStatus = (status?: {
  connected: boolean;
  type: string;
  expensive: boolean;
}) => {
  if (!status) return "Unknown";

  return `${status.connected ? "Connected" : "Disconnected"} · ${status.type} · ${
    status.expensive ? "metered" : "unmetered"
  }`;
};
