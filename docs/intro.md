---
sidebar_position: 1
title: Introduction
---

# @nobody-os/react-native-background-geolocation

Open-source background geolocation for React Native: continuous background
location tracking for iOS and Android, MIT licensed.

The React Native ecosystem's serious background-location library is
commercial. This one is not, and never will be: MIT, modern (TurboModules,
the new architecture), TypeScript-first, and tested. It is built and
dogfooded by a runner, for anyone building run, walk, hike, or delivery
tracking into a React Native app.

## How it is put together

- **Contract:** a typed TurboModule spec (`start`, `stop`,
  `getCurrentPosition`, `isTracking`) with `onLocation` / `onError` events,
  codegen-verified for both platforms.
- **Engines:** iOS on `CLLocationManager` (background updates enabled),
  Android on the platform `LocationManager` (no Play Services dependency).
- **Brains:** a pure TypeScript layer any app can use on top of the fix
  stream: haversine distance, GPS fix filtering (accuracy, jitter,
  out-of-order), and a `TrackRecorder` that builds distance, moving vs
  stopped time, and per-kilometer splits. This layer is fully unit-tested
  and runs anywhere, including CI on a machine with no phone attached.

## What you get

- Background tracking on iOS and Android from one typed API.
- Motion events while tracking: `still`, `walking`, `running`, `cycling`,
  `driving`, from the OS motion hardware.
- Provider and authorization change events: GPS or network provider
  toggled, permission granted, upgraded, or revoked.
- Stop detection: tracking pauses itself when the device sits still and
  resumes on the first real movement.
- Geofencing: circular regions with accuracy-aware enter/exit events,
  evaluated under one set of rules on both platforms.
- An offline fix queue that holds fixes through your own storage adapter
  and delivers them oldest-first in batches when a sender succeeds.

## Where to next

- [Installation](./installation.md) — install the package and set up
  permissions on both platforms, including the honest "While Using" vs
  "Always" trade-off on iOS.
- [Usage](./usage.md) — the tracking example, start to finish.
- [API reference](./api.md) — every function, event, and the pure
  TypeScript layer.
- [Why this exists](./philosophy.md) — the short version of the
  philosophy behind the library.
