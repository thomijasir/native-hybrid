import { createEffect, createSignal, onCleanup } from "solid-js";
import { UrbError } from "~/lib";
import type {
  PermissionState,
  UrbDeviceInfo,
  UrbPickedFile,
  UrbLocationResult,
  UrbPickLocationResult,
  UrbIntentResult,
  UrbNetworkStatus,
  UrbPermissionName,
} from "~/lib";

const demoPermissionNames: UrbPermissionName[] = ["camera"];
const jsonPlaceholderBaseUrl = "https://jsonplaceholder.typicode.com";
const demoBrowserUrl = "https://example.com";

type DemoPost = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

type DemoCreatedPost = DemoPost;

export const useHomeController = () => {
  const [isLoading, setIsLoading] = createSignal(false);
  const [cameraFileName, setCameraFileName] = createSignal("");
  const [cameraFileSize, setCameraFileSize] = createSignal("");
  const [bridgeError, setBridgeError] = createSignal("");
  const [isTakingPicture, setIsTakingPicture] = createSignal(false);
  const [isCheckingPermissions, setIsCheckingPermissions] = createSignal(false);
  const [isRequestingPermissions, setIsRequestingPermissions] =
    createSignal(false);
  const [isPickingMedia, setIsPickingMedia] = createSignal(false);
  const [isPickingDocument, setIsPickingDocument] = createSignal(false);
  const [isGettingLocation, setIsGettingLocation] = createSignal(false);
  const [isPickingLocation, setIsPickingLocation] = createSignal(false);
  const [isOpeningAppSettings, setIsOpeningAppSettings] = createSignal(false);
  const [isOpeningNativeIntent, setIsOpeningNativeIntent] = createSignal(false);
  const [isOpeningExternalBrowser, setIsOpeningExternalBrowser] =
    createSignal(false);
  const [isOpeningInAppBrowser, setIsOpeningInAppBrowser] = createSignal(false);
  const [isFetchingDemoGet, setIsFetchingDemoGet] = createSignal(false);
  const [isFetchingDemoPost, setIsFetchingDemoPost] = createSignal(false);
  const [isReadingDeviceInfo, setIsReadingDeviceInfo] = createSignal(false);
  const [permissions, setPermissions] = createSignal<PermissionState[]>([]);
  const [pickedFile, setPickedFile] = createSignal<UrbPickedFile>();
  const [currentLocation, setCurrentLocation] =
    createSignal<UrbLocationResult>();
  const [pickedLocation, setPickedLocation] =
    createSignal<UrbPickLocationResult>();
  const [intentResult, setIntentResult] = createSignal<UrbIntentResult>();
  const [intentStatus, setIntentStatus] = createSignal("");
  const [browserStatus, setBrowserStatus] = createSignal("");
  const [demoGetResult, setDemoGetResult] = createSignal<DemoPost>();
  const [demoPostResult, setDemoPostResult] = createSignal<DemoCreatedPost>();
  const [deviceInfo, setDeviceInfo] = createSignal<UrbDeviceInfo>();
  const [secureStorageValue, setSecureStorageValue] = createSignal("");
  const [secureStorageStatus, setSecureStorageStatus] = createSignal("");
  const [biometricsStatus, setBiometricsStatus] = createSignal("");
  const [initialDeepLink, setInitialDeepLink] = createSignal("");
  const [latestDeepLink, setLatestDeepLink] = createSignal("");
  const [networkStatus, setNetworkStatus] = createSignal<UrbNetworkStatus>();
  const [isSavingSecureStorage, setIsSavingSecureStorage] = createSignal(false);
  const [isReadingSecureStorage, setIsReadingSecureStorage] =
    createSignal(false);
  const [isDeletingSecureStorage, setIsDeletingSecureStorage] =
    createSignal(false);
  const [isCheckingBiometrics, setIsCheckingBiometrics] = createSignal(false);
  const [isAuthenticatingBiometrics, setIsAuthenticatingBiometrics] =
    createSignal(false);
  const [isReadingNetwork, setIsReadingNetwork] = createSignal(false);

  createEffect(() => {
    if (!window.urb.isAvailable()) return;

    void readInitialDeepLink();
    void getNetworkStatus();

    const unsubscribeDeepLink = window.urb.on("deepLink:open", (event) => {
      setLatestDeepLink(event.url);
    });
    const unsubscribeNetwork = window.urb.on(
      "network:statusChange",
      (event) => {
        setNetworkStatus(event);
      },
    );

    onCleanup(() => {
      unsubscribeDeepLink();
      unsubscribeNetwork();
    });
  });

  const handleClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const showNativeToast = () => {
    setBridgeError("");
    window.urb.fire({
      name: "toast",
      payload: {
        text: "Hello from UOB Private Bank",
      },
    });
  };

  const takePicture = async () => {
    setBridgeError("");
    setIsTakingPicture(true);

    try {
      const result = await window.urb.send({
        name: "camera:capture",
      });

      setCameraFileName(result.fileName);
      setCameraFileSize(formatFileSize(result.file.size));
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsTakingPicture(false);
    }
  };

  const checkPermissions = async () => {
    setBridgeError("");
    setIsCheckingPermissions(true);

    try {
      const result = await window.urb.send({
        name: "permissions:get",
      });
      setPermissions(result);
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsCheckingPermissions(false);
    }
  };

  const requestDemoPermissions = async () => {
    setBridgeError("");
    setIsRequestingPermissions(true);

    try {
      const result = await window.urb.send({
        name: "permissions:request",
        payload: {
          names: demoPermissionNames,
        },
      });
      setPermissions(result);
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsRequestingPermissions(false);
    }
  };

  const pickMedia = async () => {
    setBridgeError("");
    setIsPickingMedia(true);

    try {
      const result = await window.urb.send({
        name: "media:pick",
        payload: {
          type: "imageAndVideo",
        },
      });
      setPickedFile(result.items[0]);
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsPickingMedia(false);
    }
  };

  const pickDocument = async () => {
    setBridgeError("");
    setIsPickingDocument(true);

    try {
      const result = await window.urb.send({
        name: "document:pick",
        payload: {
          mimeTypes: ["*/*"],
        },
      });
      setPickedFile(result.items[0]);
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsPickingDocument(false);
    }
  };

  const getCurrentLocation = async () => {
    setBridgeError("");
    setIsGettingLocation(true);

    try {
      await ensureFineLocationPermission();
      const result = await window.urb.send({
        name: "location:current",
        payload: {
          accuracy: "fine",
        },
      });
      setCurrentLocation(result);
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsGettingLocation(false);
    }
  };

  const pickLocation = async () => {
    setBridgeError("");
    setIsPickingLocation(true);

    try {
      await ensureFineLocationPermission();
      const result = await window.urb.send({
        name: "location:pick",
        payload: {
          accuracy: "fine",
          initialLocation: currentLocation(),
        },
      });
      setPickedLocation(result);
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsPickingLocation(false);
    }
  };

  const runDemoGetFetch = async () => {
    setBridgeError("");
    setIsFetchingDemoGet(true);

    try {
      const response = await window.urb.send({
        name: "fetch",
        payload: {
          url: `${jsonPlaceholderBaseUrl}/posts/1`,
          method: "GET",
          headers: {
            accept: "application/json",
          },
        },
      });

      if (!response.ok) {
        throw new Error(`GET failed with HTTP ${response.status}`);
      }

      setDemoGetResult(parseDemoPost(await response.json()));
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsFetchingDemoGet(false);
    }
  };

  const openAppSettings = () => {
    setBridgeError("");
    setIntentStatus("");
    setIsOpeningAppSettings(true);

    try {
      window.urb.fire({
        name: "intent:open",
        payload: {
          target: "appSettings",
        },
      });
      setIntentStatus("Opened native app settings");
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsOpeningAppSettings(false);
    }
  };

  const openNativePickerIntent = async () => {
    setBridgeError("");
    setIntentStatus("");
    setIsOpeningNativeIntent(true);

    try {
      const platform = await readDevicePlatform();
      const initialLocation = currentLocation();
      const result = await window.urb.send({
        name: "intent:openForResult",
        payload:
          platform === "ios"
            ? {
                target: "shareSheet",
                extras: {
                  text: "Shared from the URB live demo",
                  url: demoBrowserUrl,
                },
              }
            : {
                target: "mapLocationPicker",
                extras: {
                  latitude: initialLocation?.latitude ?? 0,
                  longitude: initialLocation?.longitude ?? 0,
                  accuracyMeters: initialLocation?.accuracyMeters ?? null,
                },
              },
      });

      setIntentResult(result);
      setIntentStatus("Native intent returned a result");
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsOpeningNativeIntent(false);
    }
  };

  const readDevicePlatform = async () => {
    const existing = deviceInfo();
    if (existing) return existing.platform;

    const info = await window.urb.send({ name: "device:info" });
    setDeviceInfo(info);
    return info.platform;
  };

  const openExternalBrowser = () => {
    setBridgeError("");
    setBrowserStatus("");
    setIsOpeningExternalBrowser(true);

    try {
      window.urb.fire({
        name: "browser:open",
        payload: {
          url: demoBrowserUrl,
          mode: "external",
        },
      });
      setBrowserStatus("Opened external browser");
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsOpeningExternalBrowser(false);
    }
  };

  const openInAppBrowser = () => {
    setBridgeError("");
    setBrowserStatus("");
    setIsOpeningInAppBrowser(true);

    try {
      window.urb.fire({
        name: "browser:open",
        payload: {
          url: demoBrowserUrl,
          mode: "inApp",
        },
      });
      setBrowserStatus("Opened in-app browser");
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsOpeningInAppBrowser(false);
    }
  };

  const runDemoPostFetch = async () => {
    setBridgeError("");
    setIsFetchingDemoPost(true);

    try {
      const response = await window.urb.send({
        name: "fetch",
        payload: {
          url: `${jsonPlaceholderBaseUrl}/posts`,
          method: "POST",
          bodyJson: {
            title: "URB native fetch",
            body: "This JSON body was sent through the native URB bridge.",
            userId: 1,
          },
        },
      });

      if (!response.ok) {
        throw new Error(`POST failed with HTTP ${response.status}`);
      }

      setDemoPostResult(parseDemoPost(await response.json()));
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsFetchingDemoPost(false);
    }
  };

  const getDeviceInfo = async () => {
    setBridgeError("");
    setIsReadingDeviceInfo(true);

    try {
      const result = await window.urb.send({
        name: "device:info",
      });
      setDeviceInfo(result);
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsReadingDeviceInfo(false);
    }
  };

  const saveSecureStorageDemoValue = async () => {
    setBridgeError("");
    setSecureStorageStatus("");
    setIsSavingSecureStorage(true);

    try {
      await window.urb.send({
        name: "secureStorage:set",
        payload: {
          key: "urb.demo.value",
          value: `Saved at ${new Date().toLocaleTimeString()}`,
        },
      });
      setSecureStorageStatus("Demo value saved");
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsSavingSecureStorage(false);
    }
  };

  const readSecureStorageDemoValue = async () => {
    setBridgeError("");
    setSecureStorageStatus("");
    setIsReadingSecureStorage(true);

    try {
      const result = await window.urb.send({
        name: "secureStorage:get",
        payload: {
          key: "urb.demo.value",
        },
      });
      setSecureStorageValue(result.value ?? "");
      setSecureStorageStatus(
        result.value === null ? "No demo value stored" : "Demo value read",
      );
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsReadingSecureStorage(false);
    }
  };

  const deleteSecureStorageDemoValue = async () => {
    setBridgeError("");
    setSecureStorageStatus("");
    setIsDeletingSecureStorage(true);

    try {
      await window.urb.send({
        name: "secureStorage:delete",
        payload: {
          key: "urb.demo.value",
        },
      });
      setSecureStorageValue("");
      setSecureStorageStatus("Demo value deleted");
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsDeletingSecureStorage(false);
    }
  };

  const checkBiometricsAvailability = async () => {
    setBridgeError("");
    setBiometricsStatus("");
    setIsCheckingBiometrics(true);

    try {
      const result = await window.urb.send({
        name: "biometrics:getAvailability",
      });
      setBiometricsStatus(
        result.available
          ? "Biometrics available"
          : (result.reason ?? "Biometrics unavailable"),
      );
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsCheckingBiometrics(false);
    }
  };

  const authenticateWithBiometrics = async () => {
    setBridgeError("");
    setBiometricsStatus("");
    setIsAuthenticatingBiometrics(true);

    try {
      await window.urb.send({
        name: "biometrics:authenticate",
        payload: {
          reason: "Confirm access to the URB demo",
        },
      });
      setBiometricsStatus("Authentication succeeded");
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsAuthenticatingBiometrics(false);
    }
  };

  const readInitialDeepLink = async () => {
    try {
      const result = await window.urb.send({
        name: "deepLink:getInitial",
      });
      setInitialDeepLink(result.url ?? "");
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    }
  };

  const getNetworkStatus = async () => {
    setIsReadingNetwork(true);

    try {
      const result = await window.urb.send({
        name: "network:getStatus",
      });
      setNetworkStatus(result);
    } catch (error) {
      setBridgeError(formatBridgeError(error));
    } finally {
      setIsReadingNetwork(false);
    }
  };

  return {
    actions: {
      authenticateWithBiometrics,
      checkBiometricsAvailability,
      checkPermissions,
      deleteSecureStorageDemoValue,
      getDeviceInfo,
      getCurrentLocation,
      getNetworkStatus,
      handleClick,
      openAppSettings,
      openExternalBrowser,
      openInAppBrowser,
      openNativePickerIntent,
      pickDocument,
      pickLocation,
      pickMedia,
      requestDemoPermissions,
      runDemoGetFetch,
      runDemoPostFetch,
      readSecureStorageDemoValue,
      saveSecureStorageDemoValue,
      showNativeToast,
      takePicture,
    },
    state: {
      bridgeError,
      browserStatus,
      cameraFileName,
      cameraFileSize,
      currentLocation,
      demoGetResult,
      demoPostResult,
      deviceInfo,
      biometricsStatus,
      initialDeepLink,
      isCheckingPermissions,
      isCheckingBiometrics,
      isAuthenticatingBiometrics,
      isDeletingSecureStorage,
      isFetchingDemoGet,
      isFetchingDemoPost,
      isReadingDeviceInfo,
      isGettingLocation,
      isLoading,
      isReadingNetwork,
      isReadingSecureStorage,
      isSavingSecureStorage,
      isOpeningExternalBrowser,
      isOpeningInAppBrowser,
      isOpeningAppSettings,
      isOpeningNativeIntent,
      isPickingDocument,
      isPickingLocation,
      isPickingMedia,
      isRequestingPermissions,
      isTakingPicture,
      intentResult,
      intentStatus,
      latestDeepLink,
      networkStatus,
      pickedFile,
      pickedLocation,
      permissions,
      secureStorageStatus,
      secureStorageValue,
    },
  };
};

const parseDemoPost = (value: unknown): DemoPost => {
  const record = asRecord(value);

  return {
    id: numberFromUnknown(record.id),
    title: stringFromUnknown(record.title),
    body: stringFromUnknown(record.body),
    userId: numberFromUnknown(record.userId),
  };
};

const asRecord = (value: unknown): Record<string, unknown> => {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }

  return {};
};

const stringFromUnknown = (value: unknown) => {
  return typeof value === "string" ? value : "";
};

const numberFromUnknown = (value: unknown) => {
  return typeof value === "number" ? value : 0;
};

const ensureFineLocationPermission = async () => {
  const permissions = await window.urb.send({
    name: "permissions:get",
    payload: {
      names: ["location:fine"],
    },
  });

  if (permissions[0]?.granted) return;

  const requestedPermissions = await window.urb.send({
    name: "permissions:request",
    payload: {
      names: ["location:fine"],
    },
  });

  if (!requestedPermissions[0]?.granted) {
    throw new UrbError({
      code: "LOCATION_PERMISSION_DENIED",
      message: "Location permission is not granted",
    });
  }
};

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const formatBridgeError = (error: unknown) => {
  if (error instanceof UrbError) {
    return `${error.code}: ${error.message}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Native bridge failed";
};
