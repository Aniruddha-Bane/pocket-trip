// Provides a synchronous `localStorage` on every platform (see install-local-storage.*).
import "./install-local-storage";

import type { AppearancePreference, Trip } from "@/types/trip";

/**
 * Everything Pocket Trip saves on the device, under a single key.
 *
 * Bump STORAGE_VERSION whenever the saved shape changes, and teach
 * `migrate` how to upgrade the older shape, so nobody loses their trips.
 */
export type SavedState = { trips: Trip[]; onboarded: boolean; appearance: AppearancePreference };

const STORAGE_KEY = "pocket-trip";
const STORAGE_VERSION = 1;

type Envelope = { version: number; state: SavedState };

/** localStorage doesn't exist while the web build renders on the server. */
function store(): Storage | null {
  return typeof localStorage === "undefined" ? null : localStorage;
}

/** Returns the saved state, or null on first launch or unreadable data. */
export function loadState(): SavedState | null {
  const raw = store()?.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return migrate(JSON.parse(raw) as Envelope);
  } catch (error) {
    // Never crash on launch because of bad saved data; start fresh instead.
    console.warn("Pocket Trip: ignoring unreadable saved data", error);
    return null;
  }
}

export function saveState(state: SavedState): void {
  const envelope: Envelope = { version: STORAGE_VERSION, state };
  try {
    store()?.setItem(STORAGE_KEY, JSON.stringify(envelope));
  } catch (error) {
    console.warn("Pocket Trip: could not save trips", error);
  }
}

function migrate(envelope: Envelope): SavedState | null {
  if (!envelope || typeof envelope !== "object") return null;
  switch (envelope.version) {
    case 1:
      // v1 data saved before the appearance setting existed gets the default.
      return isSavedState(envelope.state) ? { ...envelope.state, appearance: envelope.state.appearance ?? "system" } : null;
    default:
      // Saved by a newer app version we don't understand.
      return null;
  }
}

function isSavedState(value: unknown): value is SavedState {
  const v = value as SavedState;
  return (
    !!v &&
    typeof v.onboarded === "boolean" &&
    Array.isArray(v.trips) &&
    v.trips.every(
      (t) =>
        typeof t.id === "string" &&
        typeof t.destination === "string" &&
        typeof t.startDate === "string" &&
        typeof t.endDate === "string" &&
        Array.isArray(t.activities),
    )
  );
}
