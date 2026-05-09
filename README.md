# Hybrid App WebView Boilerplate

![Screenshot](./docs/screenshot.webp)

This project is a boilerplate if you want to create hybrid apps with native and web technology, where we create a bridge between the WebView and native platforms. `android/` is for the Android app and `ios/` is for the iOS app.

The user interface and screen logic are written once in TypeScript with SolidJS and then embedded inside native Android and iOS shells. The goal is to keep the user experience consistent across platforms while still allowing each native app to handle platform-specific capabilities through a JavaScript bridge.

## Not Another Framework

Unlike PhoneGap, React Native, or Tauri, this project does not rely on a heavy cross-platform framework or abstraction layer. It is a barebones setup that directly leverages the native `WebView` on Android and iOS.

To communicate between the web UI and the native device, this boilerplate implements its own custom bridge called **URB (Unified Resources Bridge)**. This allows you to build custom native capabilities and retain full control over both the native code and the web code without being locked into a specific framework's ecosystem. For more details on URB, see [docs/URB.md](docs/URB.md).

## Demo

<video src="https://github.com/thomijasir/native-hybrid/raw/main/docs/demo-pickup-location.mp4" controls width="100%"></video>

## Architecture

The app uses a hybrid mobile architecture:

- **SolidJS + TypeScript** provides the shared application UI.
- **Vite** builds and serves the SolidJS app.
- **Android native shell** hosts the web application inside the Android app.
- **iOS native shell** hosts the same web application inside the iOS app.
- **JavaScript bridge** is intended to connect the shared web UI to native
  platform capabilities.

In this model, SolidJS owns screens, forms, buttons, navigation, and user
interactions. Native code should stay focused on mobile platform integration
such as WebView hosting, device APIs, secure storage, biometric authentication,
push notifications, and other platform-specific features.

## Repository Structure

```text
.
├── android/              # Native Android app shell
├── ios/                  # Native iOS app shell
├── public/               # Static web assets
├── src/                  # Shared SolidJS application
│   ├── pages/            # App screens
│   │   ├── Home/
│   │   ├── Login/
│   │   └── SignUp/
│   ├── App.tsx           # Solid router and route registration
│   ├── index.css         # Global styles
│   └── index.tsx         # Web app entry point
├── index.html            # Vite HTML entry
├── package.json          # Frontend scripts and dependencies
└── vite.config.ts        # Vite, SolidJS, and Tailwind configuration
```

## Frontend

The frontend is built with:

- **SolidJS** for reactive UI.
- **TypeScript** for type-safe application code.
- **Solid Router** for in-app navigation.
- **Tailwind CSS** for styling.
- **Vite** for local development and production builds.

Current routes:

- `/` - Home screen
- `/login` - Login screen
- `/signup` - Sign-up screen

The app uses `HashRouter`, which is suitable for WebView environments because
routes are kept client-side and do not require native or server URL rewriting.

## Native Apps

Debug native builds load the Vite dev server for hot reload. Production builds
load bundled web assets generated from `dist/`.

### Android

The Android app lives in:

```text
android/
```

The current Android entry point is:

```text
android/app/src/main/java/com/example/mywebview/MainActivity.kt
```

Android is responsible for hosting the WebView and exposing native Android
capabilities to the SolidJS layer through a bridge.

Android debug WebView URL:

```text
http://10.0.2.2:5173/
```

`10.0.2.2` is the Android emulator route back to the host machine. Release
builds load:

```text
file:///android_asset/web/index.html
```

### iOS

The iOS app lives in:

```text
ios/
```

The current iOS SwiftUI entry point is:

```text
ios/mywebview/ContentView.swift
```

iOS is responsible for hosting the WebView and exposing native iOS capabilities
to the SolidJS layer through a bridge.

iOS debug WebView URL:

```text
http://localhost:5173/
```

Release builds load the bundled `web/index.html` folder resource.

## Development

### Package Manager

This project requires Bun. Use `bun install` for dependencies and `bun run`
for every project script.

Do not use `npm`, `yarn`, or `pnpm`. The install lifecycle explicitly fails
outside Bun because dependency resolution and script execution are standardized
on Bun for this repository.

Install dependencies:

```bash
bun install
```

Run the SolidJS app locally:

```bash
bun run dev
```

Open the local development server:

```text
http://localhost:5173
```

Build the shared web app:

```bash
bun run build
```

Preview the production build:

```bash
bun run preview
```

## Build Output

The production web build is generated into:

```text
dist/
```

Native WebView integration can load either a development server during local
development or the built assets from `dist/` for packaged mobile builds.

## Project Direction

The intended boundary is:

- Build reusable screens and trading UI in SolidJS.
- Keep platform-specific code inside `android/` and `ios/`.
- Use the JavaScript bridge for native capabilities.
- Keep business-facing UI behavior consistent between Android and iOS.
- Optimize the WebView layer carefully because hybrid apps are
  latency-sensitive and interaction-heavy.

## Notes

This repository is still in an early setup phase. Android and iOS shells are
present, while WebView hosting and bridge APIs should be developed as the next
native integration layer.
