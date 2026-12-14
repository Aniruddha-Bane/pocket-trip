<p align="center">
  <img src="docs/assets/icon.png" width="96" height="96" alt="Pocket Trip icon" />
</p>

<h1 align="center">Pocket Trip</h1>

<p align="center">
  A calm, beautiful travel planner for iOS and Android.<br />
  Plan every trip day by day — everything stays on your phone.
</p>

<p align="center">
  <a href="https://aniruddha-bane.github.io/pocket-trip/">Website</a> ·
  <a href="https://github.com/Aniruddha-Bane/pocket-trip/releases/latest">Download APK</a>
</p>

<p align="center">
  <img src="docs/assets/screen-home.webp" width="200" alt="Home" />
  <img src="docs/assets/screen-trip.webp" width="200" alt="Trip plan" />
  <img src="docs/assets/screen-explore.webp" width="200" alt="Explore" />
</p>

## Features

- **Trips** — create a trip with a destination, dates and a cover photo; edit or delete it later.
- **Day-by-day plans** — add activities to a day (or "anytime"), with optional time and notes, and tick them off.
- **Agenda** — every activity across your upcoming trips, grouped by day, filterable by to do / done.
- **Explore** — hand-picked destination ideas that create a trip with starter activities.
- **Liquid glass tab bar** — native Liquid Glass on iOS 26+, live frosted blur on Android and older iOS.
- **Onboarding, splash screen and app icon**, light & dark themes, haptics on iOS.
- **Offline & private** — no account, no backend. Data is saved locally on the device.

## Tech stack

Expo SDK 58 · React Native · TypeScript · Expo Router · Reanimated · expo-glass-effect · expo-blur · expo-sqlite (localStorage)

## Run it locally

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the Camera app (iOS). Your phone and computer must be on the same Wi-Fi network — or run `npx expo start --tunnel`.

## Build an Android APK

```bash
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

When the build finishes, EAS prints a download link / QR code for the `.apk`.

## Project layout

```
src/
  app/         routes (Expo Router)
  screens/     screen bodies
  components/  shared UI (glass tab bar, buttons, fields…)
  store/       state + local persistence
  theme/       colors, spacing, type, motion tokens
  data/        sample trips, ideas, cover photos
  utils/       date + haptics helpers
docs/          landing page (GitHub Pages)
```

## Checks

```bash
npx tsc --noEmit
npx expo lint
```

Photos from [Unsplash](https://unsplash.com).
