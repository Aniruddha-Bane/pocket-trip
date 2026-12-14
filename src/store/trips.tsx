import { createContext, use, useEffect, useMemo, useReducer, type ReactNode } from "react";
import { Appearance } from "react-native";

import { createSampleTrips } from "@/data/sample-trips";
import type { Activity, AppearancePreference, NewActivity, NewTrip, Trip } from "@/types/trip";
import { today } from "@/utils/date";
import { loadState, saveState, type SavedState } from "./storage";

/**
 * The app's single store. State is read from the device once at launch
 * (synchronously, so there is no loading flash) and written back after
 * every change.
 */

type State = SavedState;

const EMPTY_STATE: State = { trips: [], onboarded: false, appearance: "system" };

type Action =
  | { type: "finishOnboarding" }
  | { type: "replayOnboarding" }
  | { type: "setAppearance"; appearance: AppearancePreference }
  | { type: "loadSampleTrips" }
  | { type: "eraseAll" }
  | { type: "addTrip"; trip: Trip }
  | { type: "updateTrip"; tripId: string; changes: Partial<NewTrip> }
  | { type: "deleteTrip"; tripId: string }
  | { type: "addActivities"; tripId: string; activities: Activity[] }
  | { type: "updateActivity"; tripId: string; activityId: string; changes: Partial<NewActivity> }
  | { type: "toggleActivity"; tripId: string; activityId: string }
  | { type: "deleteActivity"; tripId: string; activityId: string };

function mapTrip(trips: Trip[], tripId: string, fn: (trip: Trip) => Trip): Trip[] {
  return trips.map((trip) => (trip.id === tripId ? fn(trip) : trip));
}

function mapActivity(trip: Trip, activityId: string, fn: (a: Activity) => Activity): Trip {
  return { ...trip, activities: trip.activities.map((a) => (a.id === activityId ? fn(a) : a)) };
}

export function tripsReducer(state: State, action: Action): State {
  switch (action.type) {
    case "finishOnboarding":
      return { ...state, onboarded: true };
    case "replayOnboarding":
      return { ...state, onboarded: false };
    case "setAppearance":
      return { ...state, appearance: action.appearance };
    case "loadSampleTrips": {
      const existing = new Set(state.trips.map((t) => t.id));
      return { ...state, trips: [...state.trips, ...createSampleTrips().filter((t) => !existing.has(t.id))] };
    }
    case "eraseAll":
      return { ...state, trips: [] };
    case "addTrip":
      return { ...state, trips: [...state.trips, action.trip] };
    case "updateTrip":
      return {
        ...state,
        trips: mapTrip(state.trips, action.tripId, (trip) => {
          const next = { ...trip, ...action.changes };
          // Activities pinned to days that are no longer in the trip become "anytime".
          return {
            ...next,
            activities: next.activities.map((a) =>
              a.date && (a.date < next.startDate || a.date > next.endDate) ? { ...a, date: undefined } : a,
            ),
          };
        }),
      };
    case "deleteTrip":
      return { ...state, trips: state.trips.filter((t) => t.id !== action.tripId) };
    case "addActivities":
      return {
        ...state,
        trips: mapTrip(state.trips, action.tripId, (trip) => ({
          ...trip,
          activities: [...trip.activities, ...action.activities],
        })),
      };
    case "updateActivity":
      return {
        ...state,
        trips: mapTrip(state.trips, action.tripId, (trip) =>
          mapActivity(trip, action.activityId, (a) => ({ ...a, ...action.changes })),
        ),
      };
    case "toggleActivity":
      return {
        ...state,
        trips: mapTrip(state.trips, action.tripId, (trip) =>
          mapActivity(trip, action.activityId, (a) => ({ ...a, completed: !a.completed })),
        ),
      };
    case "deleteActivity":
      return {
        ...state,
        trips: mapTrip(state.trips, action.tripId, (trip) => ({
          ...trip,
          activities: trip.activities.filter((a) => a.id !== action.activityId),
        })),
      };
  }
}

export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

type StoreValue = State & {
  finishOnboarding: () => void;
  replayOnboarding: () => void;
  setAppearance: (appearance: AppearancePreference) => void;
  /** Adds the demo trips (skips any already present). */
  loadSampleTrips: () => void;
  /** Deletes every trip. Preferences are kept. */
  eraseAll: () => void;
  /** Creates a trip, optionally with starter activities; returns its id. */
  addTrip: (input: NewTrip, starterActivities?: string[]) => string;
  updateTrip: (tripId: string, changes: Partial<NewTrip>) => void;
  deleteTrip: (tripId: string) => void;
  addActivity: (tripId: string, input: NewActivity) => void;
  updateActivity: (tripId: string, activityId: string, changes: Partial<NewActivity>) => void;
  toggleActivity: (tripId: string, activityId: string) => void;
  deleteActivity: (tripId: string, activityId: string) => void;
};

const TripsContext = createContext<StoreValue | null>(null);

export function TripsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(tripsReducer, undefined, () => ({ ...EMPTY_STATE, ...loadState() }));

  // Persist after every change. The data is small, so a full write is cheap.
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply the appearance override to the whole app, native controls included.
  useEffect(() => {
    if (process.env.EXPO_OS === "web") return;
    Appearance.setColorScheme(state.appearance === "system" ? "unspecified" : state.appearance);
  }, [state.appearance]);

  const value = useMemo<StoreValue>(
    () => ({
      ...state,
      finishOnboarding: () => dispatch({ type: "finishOnboarding" }),
      replayOnboarding: () => dispatch({ type: "replayOnboarding" }),
      setAppearance: (appearance) => dispatch({ type: "setAppearance", appearance }),
      loadSampleTrips: () => dispatch({ type: "loadSampleTrips" }),
      eraseAll: () => dispatch({ type: "eraseAll" }),
      addTrip: (input, starterActivities = []) => {
        const id = createId();
        const activities = starterActivities.map((title) => ({ id: createId(), title, completed: false }));
        dispatch({ type: "addTrip", trip: { ...input, id, activities } });
        return id;
      },
      updateTrip: (tripId, changes) => dispatch({ type: "updateTrip", tripId, changes }),
      deleteTrip: (tripId) => dispatch({ type: "deleteTrip", tripId }),
      addActivity: (tripId, input) =>
        dispatch({ type: "addActivities", tripId, activities: [{ ...input, id: createId(), completed: false }] }),
      updateActivity: (tripId, activityId, changes) =>
        dispatch({ type: "updateActivity", tripId, activityId, changes }),
      toggleActivity: (tripId, activityId) => dispatch({ type: "toggleActivity", tripId, activityId }),
      deleteActivity: (tripId, activityId) => dispatch({ type: "deleteActivity", tripId, activityId }),
    }),
    [state],
  );

  return <TripsContext value={value}>{children}</TripsContext>;
}

export function useTrips(): StoreValue {
  const ctx = use(TripsContext);
  if (!ctx) throw new Error("useTrips must be used inside <TripsProvider>");
  return ctx;
}

/** Trips that haven't ended yet, soonest first. */
export function useUpcomingTrips(): Trip[] {
  const { trips } = useTrips();
  const now = today();
  return trips.filter((t) => t.endDate >= now).sort((a, b) => a.startDate.localeCompare(b.startDate));
}

/** Trips that have ended, most recent first. */
export function usePastTrips(): Trip[] {
  const { trips } = useTrips();
  const now = today();
  return trips.filter((t) => t.endDate < now).sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export function useTrip(id: string | undefined): Trip | undefined {
  const { trips } = useTrips();
  return trips.find((t) => t.id === id);
}

export function tripProgress(trip: Trip): { done: number; total: number } {
  return { done: trip.activities.filter((a) => a.completed).length, total: trip.activities.length };
}
