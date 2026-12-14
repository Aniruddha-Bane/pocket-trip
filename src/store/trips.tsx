import { createContext, use, useEffect, useMemo, useReducer, type ReactNode } from "react";

import { createSampleTrips } from "@/data/sample-trips";
import type { Activity, NewActivity, NewTrip, Trip } from "@/types/trip";
import { today } from "@/utils/date";
import { loadState, saveState, type SavedState } from "./storage";

/**
 * The app's trip store. State is read from the device once at launch
 * (synchronously, so there is no loading flash) and written back after
 * every change.
 */

type State = SavedState;

const EMPTY_STATE: State = { trips: [], onboarded: false };

type Action =
  | { type: "finishOnboarding" }
  | { type: "loadSampleTrips" }
  | { type: "addTrip"; trip: Trip }
  | { type: "deleteTrip"; tripId: string }
  | { type: "addActivity"; tripId: string; activity: Activity }
  | { type: "toggleActivity"; tripId: string; activityId: string }
  | { type: "deleteActivity"; tripId: string; activityId: string };

function updateTrip(trips: Trip[], tripId: string, fn: (trip: Trip) => Trip): Trip[] {
  return trips.map((trip) => (trip.id === tripId ? fn(trip) : trip));
}

export function tripsReducer(state: State, action: Action): State {
  switch (action.type) {
    case "finishOnboarding":
      return { ...state, onboarded: true };
    case "loadSampleTrips":
      return { ...state, trips: [...state.trips, ...createSampleTrips()] };
    case "addTrip":
      return { ...state, trips: [...state.trips, action.trip] };
    case "deleteTrip":
      return { ...state, trips: state.trips.filter((t) => t.id !== action.tripId) };
    case "addActivity":
      return {
        ...state,
        trips: updateTrip(state.trips, action.tripId, (trip) => ({
          ...trip,
          activities: [...trip.activities, action.activity],
        })),
      };
    case "toggleActivity":
      return {
        ...state,
        trips: updateTrip(state.trips, action.tripId, (trip) => ({
          ...trip,
          activities: trip.activities.map((a) =>
            a.id === action.activityId ? { ...a, completed: !a.completed } : a,
          ),
        })),
      };
    case "deleteActivity":
      return {
        ...state,
        trips: updateTrip(state.trips, action.tripId, (trip) => ({
          ...trip,
          activities: trip.activities.filter((a) => a.id !== action.activityId),
        })),
      };
  }
}

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

type TripsContextValue = State & {
  finishOnboarding: () => void;
  /** Adds the demo trips — offered from the empty home screen. */
  loadSampleTrips: () => void;
  addTrip: (input: NewTrip) => string;
  deleteTrip: (tripId: string) => void;
  addActivity: (tripId: string, input: NewActivity) => void;
  toggleActivity: (tripId: string, activityId: string) => void;
  deleteActivity: (tripId: string, activityId: string) => void;
};

const TripsContext = createContext<TripsContextValue | null>(null);

export function TripsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(tripsReducer, undefined, () => loadState() ?? EMPTY_STATE);

  // Persist after every change. The data is small, so a full write is cheap.
  useEffect(() => {
    saveState(state);
  }, [state]);

  const value = useMemo<TripsContextValue>(
    () => ({
      ...state,
      finishOnboarding: () => dispatch({ type: "finishOnboarding" }),
      loadSampleTrips: () => dispatch({ type: "loadSampleTrips" }),
      addTrip: (input) => {
        const id = createId();
        dispatch({ type: "addTrip", trip: { ...input, id, activities: [] } });
        return id;
      },
      deleteTrip: (tripId) => dispatch({ type: "deleteTrip", tripId }),
      addActivity: (tripId, input) =>
        dispatch({ type: "addActivity", tripId, activity: { ...input, id: createId(), completed: false } }),
      toggleActivity: (tripId, activityId) => dispatch({ type: "toggleActivity", tripId, activityId }),
      deleteActivity: (tripId, activityId) => dispatch({ type: "deleteActivity", tripId, activityId }),
    }),
    [state],
  );

  return <TripsContext value={value}>{children}</TripsContext>;
}

export function useTrips(): TripsContextValue {
  const ctx = use(TripsContext);
  if (!ctx) throw new Error("useTrips must be used inside <TripsProvider>");
  return ctx;
}

/** Trips that haven't ended yet, soonest first. */
export function useUpcomingTrips(): Trip[] {
  const { trips } = useTrips();
  const now = today();
  return trips
    .filter((t) => t.endDate >= now)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

/** Trips that have ended, most recent first. */
export function usePastTrips(): Trip[] {
  const { trips } = useTrips();
  const now = today();
  return trips
    .filter((t) => t.endDate < now)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export function useTrip(id: string | undefined): Trip | undefined {
  const { trips } = useTrips();
  return trips.find((t) => t.id === id);
}

export function tripProgress(trip: Trip): { done: number; total: number } {
  return {
    done: trip.activities.filter((a) => a.completed).length,
    total: trip.activities.length,
  };
}
