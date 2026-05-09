import type { Component } from "solid-js";
import { CameraCapturePlayground } from "./CameraCapture.story";
import { DocumentPickPlayground } from "./DocumentPick.story";
import { FetchPlayground } from "./Fetch.story";
import { IntentOpenForResultPlayground } from "./IntentOpenForResult.story";
import { LocationCurrentPlayground } from "./LocationCurrent.story";
import { LocationPickPlayground } from "./LocationPick.story";
import { MediaPickPlayground } from "./MediaPick.story";
import { PermissionGetPlayground } from "./PermissionGet.story";
import { PermissionsRequestPlayground } from "./PermissionsRequest.story";
import { WebsocketClosePlayground } from "./WebsocketClose.story";
import { WebsocketOpenPlayground } from "./WebsocketOpen.story";
import { WebsocketSendPlayground } from "./WebsocketSend.story";
import { ClipboardGetTextPlayground } from "./ClipboardGetText.story";
import { ClipboardSetTextPlayground } from "./ClipboardSetText.story";
import { DeviceInfoPlayground } from "./DeviceInfo.story";
import { SecureStorageSetPlayground } from "./SecureStorageSet.story";
import { SecureStorageGetPlayground } from "./SecureStorageGet.story";
import { SecureStorageDeletePlayground } from "./SecureStorageDelete.story";
import { SecureStorageClearPlayground } from "./SecureStorageClear.story";
import { BiometricsGetAvailabilityPlayground } from "./BiometricsGetAvailability.story";
import { BiometricsAuthenticatePlayground } from "./BiometricsAuthenticate.story";
import { DeepLinkGetInitialPlayground } from "./DeepLinkGetInitial.story";
import { DeepLinkOpenPlayground } from "./DeepLinkOpen.story";
import { NetworkGetStatusPlayground } from "./NetworkGetStatus.story";
import { NetworkStatusChangePlayground } from "./NetworkStatusChange.story";
import { ToastPlayground } from "./Toast.story";
import { IntentOpenPlayground } from "./IntentOpen.story";
import { BrowserOpenPlayground } from "./BrowserOpen.story";
import type { UrbPlaygroundProps } from "./CameraCapture.story";

export type { UrbPlaygroundProps };

export const playgroundById: Record<string, Component<UrbPlaygroundProps>> = {
  "biometrics:authenticate": BiometricsAuthenticatePlayground,
  "biometrics:getAvailability": BiometricsGetAvailabilityPlayground,
  "browser:open": BrowserOpenPlayground,
  "camera:capture": CameraCapturePlayground,
  "clipboard:getText": ClipboardGetTextPlayground,
  "clipboard:setText": ClipboardSetTextPlayground,
  "deepLink:getInitial": DeepLinkGetInitialPlayground,
  "deepLink:open": DeepLinkOpenPlayground,
  "device:info": DeviceInfoPlayground,
  "document:pick": DocumentPickPlayground,
  fetch: FetchPlayground,
  "intent:open": IntentOpenPlayground,
  "intent:openForResult": IntentOpenForResultPlayground,
  "location:current": LocationCurrentPlayground,
  "location:pick": LocationPickPlayground,
  "media:pick": MediaPickPlayground,
  "network:getStatus": NetworkGetStatusPlayground,
  "network:statusChange": NetworkStatusChangePlayground,
  "permissions:get": PermissionGetPlayground,
  "permissions:request": PermissionsRequestPlayground,
  "secureStorage:clear": SecureStorageClearPlayground,
  "secureStorage:delete": SecureStorageDeletePlayground,
  "secureStorage:get": SecureStorageGetPlayground,
  "secureStorage:set": SecureStorageSetPlayground,
  toast: ToastPlayground,
  "websocket:close": WebsocketClosePlayground,
  "websocket:open": WebsocketOpenPlayground,
  "websocket:send": WebsocketSendPlayground,
};
