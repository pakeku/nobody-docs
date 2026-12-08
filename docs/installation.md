---
sidebar_position: 2
title: Installation
---

# Installation

```sh
npm install @nobody-os/react-native-background-geolocation
# or
yarn add @nobody-os/react-native-background-geolocation
```

## Permissions

Your app owns the permission prompts; the library owns the tracking.

- **Android:** the library's manifest declares fine/coarse/background
  location and foreground-service permissions. Request
  `ACCESS_FINE_LOCATION` at runtime (and background location separately)
  before calling `start`.
- **iOS:** add `NSLocationWhenInUseUsageDescription` and
  `NSLocationAlwaysAndWhenInUseUsageDescription` to your Info.plist and
  enable the `location` background mode. The example app shows both.

## iOS: "While Using" vs "Always", honestly

iOS gives your user two meaningful choices, and they are not equal for
a tracking library. Pick the one your app actually needs, and ask for
"Always" only when you use what it unlocks.

| Capability | While Using | Always |
| --- | --- | --- |
| Track while the app is open | Yes | Yes |
| Keep tracking with the app in the background | Yes | Yes |
| Survive the user swiping the app away | No | Yes (significant-change relaunch + state restoration) |
| Resume by itself after iOS terminates the app | No | Yes |
| Extra system prompts and periodic reminders to the user | No | Yes |

Practical guidance:

- A workout tracker that only records while the user keeps the app
  alive can live on "While Using", but one swipe ends the session for
  good. If losing a long run to an accidental swipe is unacceptable,
  you need "Always", and since v0.1.4 this library resumes the session
  automatically after a system relaunch when it has it.
- iOS only ever offers the "Always" upgrade after the user has granted
  "While Using" and the app has used it, and Apple reviews apps that
  request it. Explain the benefit in your usage-description strings in
  plain words, for example: "Your runs keep recording if the app is
  closed, so a long run is never lost."
- While tracking in the background the library shows the system
  background-location indicator, so the user can always see that
  tracking is live.

:::warning
Ask for "Always" only when you use what it unlocks. Requesting it
without needing it costs you user trust and App Review goodwill.
:::

## Android: the notification is part of the deal

Background tracking runs in a foreground service, which Android
requires to show a persistent notification. That is a feature, not
fine print: the user can always see that tracking is on. Set
`notificationTitle` and `notificationText` in the start config so the
notification speaks in your app's voice. On Android 13+ the
notification's visibility needs the `POST_NOTIFICATIONS` runtime
permission (declared in the library manifest); the service still runs
without it, but the user will not see the notification in the drawer.
