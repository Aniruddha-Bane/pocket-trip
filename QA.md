# QA checklist

Test on a real phone with Expo Go (`npx expo start`, scan the QR code). Tick each item on **iOS** and **Android**.

## First launch
- [ ] Splash screen shows the pin icon on taupe (espresso in dark mode), then fades to the app
- [ ] Onboarding: swipe through 3 pages; dots and text follow the swipe
- [ ] "Skip" and "Let's start" both land on the Trips tab
- [ ] Home shows the empty state with "Plan a trip", "Explore" and "sample trips"

## Tab bar
- [ ] Floating, rounded, see-through glass bar; content scrolls visibly behind it
- [ ] iOS 26+: native Liquid Glass. Older iOS / Android: frosted blur
- [ ] Active tab is a white pill with a label; switching tabs is instant
- [ ] Nothing at the bottom of any screen is hidden behind the bar

## Trips
- [ ] Create a trip: empty destination is blocked with a message
- [ ] Date pickers open (iOS compact picker, Android dialog); end date can't be before start
- [ ] Pick a cover photo; save opens the new trip
- [ ] Trip ⋯ menu → Edit trip changes are saved; Delete trip asks for confirmation
- [ ] "Add sample trips" in You fills Home with 3 upcoming trips + 1 past trip

## Activities
- [ ] Add an activity to a specific day and to "Anytime", with time and notes
- [ ] Tap the circle to complete/uncomplete; progress updates on trip and Home card
- [ ] Day chips filter the list
- [ ] Long-press an activity → Edit / Delete

## Agenda & Explore
- [ ] Agenda groups by day with Today/Tomorrow labels; To do / Done / All filter works
- [ ] Long-press an agenda item opens its trip
- [ ] Explore mood chips filter ideas; "Plan this trip" prefills the form with starter activities

## You
- [ ] Stats match your trips
- [ ] Appearance: System / Light / Dark switches the whole app
- [ ] Replay onboarding shows onboarding again
- [ ] Erase all trips asks for confirmation, then Home is empty

## Persistence
- [ ] Close the app fully (swipe away) and reopen — trips, activities, completion and theme are kept
- [ ] Onboarding does not show again

## General
- [ ] Haptic ticks on iOS when completing and saving
- [ ] Keyboard never covers the field you are typing in or the Save button
- [ ] Notch / home indicator / Android nav bar never overlap content
- [ ] Large system text size still readable and usable
