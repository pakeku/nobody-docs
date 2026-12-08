---
sidebar_position: 4
title: API reference
---

# API reference

| Function | Description |
| --- | --- |
| `start(config)` | Start background tracking. Config: `desiredAccuracy` (`'high'` / `'balanced'` / `'low'`), `distanceFilter` (m), `interval` / `fastestInterval` (ms, Android), `stopTimeout` (min, see below), `debug`. |
| `stop()` | Stop tracking and release the native engine. |
| `getCurrentPosition()` | One-shot position query: ask the OS where the device is right now. |
| `isTracking()` | Whether native tracking is currently running. |
| `addLocationListener(cb)` | Subscribe to fixes while tracking. Returns a subscription with `.remove()`. |
| `addErrorListener(cb)` | Subscribe to native errors (`code` 1 = permission denied, 2 = position unavailable, 3 = timeout). |
| `addMotionListener(cb)` | Subscribe to motion activity changes while tracking: `still`, `walking`, `running`, `cycling`, `driving`, from the OS motion hardware (CoreMotion on iOS; accelerometer + step counter on Android). |
| `addProviderListener(cb)` | Subscribe to provider and authorization changes: GPS or network provider toggled, permission granted, upgraded, or revoked. |
| `addGeofence(geofence)` | Register a circular region to watch, or replace one by id. See Geofencing below. |
| `addGeofences(geofences)` | Register several regions at once, or replace them by id. |
| `removeGeofence(id)` | Unregister a region by id. Unknown ids are ignored. |
| `removeAllGeofences()` | Unregister every region. |
| `getGeofences()` | The registered regions, with notification defaults applied. |
| `addGeofenceListener(cb)` | Subscribe to geofence entries and exits. Returns a subscription with `.remove()`. |

Plus the pure layer, exported from the same package: `haversineMeters`,
`totalDistanceMeters`, `filterByAccuracy`, `shouldAcceptFix`,
`TrackRecorder` (with `serialize()` / `TrackRecorder.restore()` session
persistence), `KalmanSmoother`, `AdaptiveSampler` with
`SamplerController`, `MotionGate` with `GateController`,
`GeofenceEngine` with `GeofenceController`, `OfflineFixQueue`, and
their types.

## Stop detection (`stopTimeout`)

Tracking pauses itself when the device sits still. After
`stopTimeout` minutes of detected stillness (from the OS motion
hardware), the native engines stop the GPS subscription while keeping
motion detection alive; the first real movement resumes recording
immediately. `stopTimeout` defaults to **5 minutes** when omitted;
set it to `0` to disable stop detection and record continuously, or
to any positive number of minutes to use that budget. An `unknown`
motion classification never pauses recording. On iOS,
significant-change monitoring stays armed while paused, so a long
still period followed by real travel reopens recording (and can
relaunch a terminated app, with "Always" authorization) as before.

## Geofencing

Register circular regions and hear about crossings as they happen:

```ts
await BackgroundGeolocation.addGeofence({
  id: 'home',
  latitude: 42.3601,
  longitude: -71.0589,
  radius: 150, // meters
  // notifyOnEntry / notifyOnExit default to true; set either to
  // false to mute that direction (the state still tracks).
});

const subscription = BackgroundGeolocation.addGeofenceListener((event) => {
  // event: { geofenceId, action: 'enter' | 'exit', location, timestamp }
  console.log(`${event.action} ${event.geofenceId}`);
});
```

A geofence is `{id, latitude, longitude, radius, notifyOnEntry?,
notifyOnExit?}`.

Events fire natively on both platforms, under one set of rules (the
policy is stated once, in `src/geo/geofence.ts`, and exported as
`GeofenceEngine` / `GeofenceController` for consumers who want to
evaluate fences against their own fix stream):

- A fix counts as evidence only when its accuracy is 50 m or better.
  A fix is *definitely inside* when distance + accuracy fits the
  radius and *definitely outside* when distance − accuracy clears it;
  between those bounds the region keeps its prior state, so a device
  sitting on the fence line does not flap enter/exit.
- **The first determination is silent.** When a region is registered
  (or its definition replaced), the first fix or OS callback that
  places the device only establishes the state — no event. Events
  fire only on crossings observed after that, so registering a fence
  around the user's current location never synthesizes an "enter".

Platform notes:

- **iOS** evaluates every delivered fix *and* hands regions to
  CoreLocation's region monitoring, whose callbacks are treated as
  authoritative determinations of the same state machine. iOS
  monitors at most **20 regions per app**: when more are registered,
  the 20 nearest the last known location are monitored (fix
  evaluation still covers all of them), and the monitored set
  refreshes as the device moves. A monitored radius is clamped to
  the OS maximum region monitoring distance. Region-callback events
  carry the last known fix as their `location`, or a synthetic fix
  at the region center when no fix is known yet. Regions persist
  across relaunches and are restored when the app comes back;
  delivering their events in the background requires **"Always"**
  authorization, like tracking restoration. Treat **~100 m as the
  practical minimum radius**: smaller fences are inside GPS noise.
- **Android** evaluates regions inside the foreground service's fix
  pipeline, so events fire **while tracking runs**. There is no OS
  region monitoring on Android in this library: the Play Services
  Geofencing API would break the no-Play-Services design, so fences
  are computed from the same fixes tracking already collects.

## Offline queue

Tracking does not stop where coverage does. `OfflineFixQueue` holds
fixes through a storage adapter your app supplies (AsyncStorage, MMKV,
a file) and delivers them oldest-first in batches when a sender
succeeds:

```ts
import { OfflineFixQueue } from '@nobody-os/react-native-background-geolocation';

const queue = new OfflineFixQueue({ storage: myStorageAdapter });
await queue.init(); // restores any backlog from before a restart
await queue.enqueue(fix); // per accepted fix, online or not
const { sentCount, remainingCount } = await queue.flush((batch) =>
  api.postFixes(batch)
);
```

A batch leaves the queue only after the sender accepts it; a failure
keeps everything unsent, persisted, ready for the next attempt.
