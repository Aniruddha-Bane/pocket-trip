export type Activity = {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD) within the trip, or undefined for "anytime". */
  date?: string;
  /** 24h "HH:mm". */
  time?: string;
  notes?: string;
  completed: boolean;
};

export type Trip = {
  id: string;
  destination: string;
  country: string;
  /** ISO dates (YYYY-MM-DD). */
  startDate: string;
  endDate: string;
  coverImage: string;
  activities: Activity[];
};

export type NewTrip = Omit<Trip, "id" | "activities">;
export type NewActivity = Omit<Activity, "id" | "completed">;

export type AppearancePreference = "system" | "light" | "dark";
