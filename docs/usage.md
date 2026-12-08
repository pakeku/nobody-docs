---
sidebar_position: 3
title: Usage
---

# Usage

```ts
import BackgroundGeolocation, {
  TrackRecorder,
} from '@nobody-os/react-native-background-geolocation';

const recorder = new TrackRecorder();

const subscription = BackgroundGeolocation.addLocationListener((fix) => {
  recorder.addFix(fix);
  console.log(
    `${(recorder.distanceMeters / 1000).toFixed(2)} km`,
    `pace ${recorder.averagePaceSecondsPerKm.toFixed(0)} s/km`
  );
});

await BackgroundGeolocation.start({
  desiredAccuracy: 'high', // GPS, for run/walk tracking
  distanceFilter: 10, // meters between fixes
});

// Later, when the workout ends:
await BackgroundGeolocation.stop();
subscription.remove();

// One-shot query, no tracking:
const fix = await BackgroundGeolocation.getCurrentPosition();
```

## How it reads

- Create a `TrackRecorder` from the pure TypeScript layer. It consumes
  the fix stream and builds distance, moving vs stopped time, and
  per-kilometer splits on top of it.
- Subscribe with `addLocationListener` and feed every fix to the
  recorder. The subscription has a `.remove()` for when you are done.
- `start` takes the tracking config: `desiredAccuracy` (`'high'` for
  GPS-grade run/walk tracking) and `distanceFilter` in meters between
  fixes.
- `stop` ends tracking and releases the native engine.
- `getCurrentPosition` is a one-shot query: ask the OS where the device
  is right now, no tracking session required.

The full surface, including motion, provider, and geofence events, is
in the [API reference](./api.md).
