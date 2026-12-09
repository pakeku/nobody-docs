---
sidebar_position: 6
title: Roadmap
---

# Roadmap

The full plan lives in the library repo's
[ROADMAP.md](https://github.com/pakeku/react-native-background-geolocation/blob/main/ROADMAP.md)
and in the
[issue tracker](https://github.com/pakeku/react-native-background-geolocation/issues).
Shipped so far: the Android foreground service and iOS state
restoration, activity-aware sampling with an offline fix queue, and
geofencing events — free, like everything else here.

Next is parity where it counts. A spec comparison against the
commercial incumbent turned up four capabilities worth adopting, each
tracked as its own issue:

- **[`setConfig`](https://github.com/pakeku/react-native-background-geolocation/issues/19)** — retune a running engine in place: apply a partial config over the current one, no stop/start cycle.
- **[`changePace`](https://github.com/pakeku/react-native-background-geolocation/issues/20)** — a manual override of the motion gate, for when the user knows better than the sensors. The override wins over the automatic `stopTimeout` gate until the session ends.
- **[Odometer](https://github.com/pakeku/react-native-background-geolocation/issues/21)** — a native cumulative distance counter that survives restarts, fed by accepted fixes only and readable (or reseeded) at any time.
- **[`requestTemporaryFullAccuracy`](https://github.com/pakeku/react-native-background-geolocation/issues/22)** — the iOS prompt that upgrades reduced location accuracy for a stated purpose, like recording a workout. (The consuming app declares the purpose key in its Info.plist; Android reports its grant state, having no equivalent upgrade.)

What is deliberately not on this list: a built-in location database
and HTTP sync layer. The incumbent's engine stores every fix and
uploads them to a server; this library keeps neither. Your app owns
its data and its transport — the `OfflineFixQueue` ships fixes to a
sender *you* supply. That is not a missing feature. It is the point.
