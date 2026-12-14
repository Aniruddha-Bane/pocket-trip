import type { Trip } from "@/types/trip";
import { addDays, today } from "@/utils/date";
import { covers } from "./covers";

/**
 * Demo content for the UI phase. Dates are relative to today so the
 * "upcoming" view always has something to show.
 */
export function createSampleTrips(): Trip[] {
  const t = today();
  const kyotoStart = addDays(t, 12);
  const santoriniStart = addDays(t, 41);
  const icelandStart = addDays(t, 78);
  const romeStart = addDays(t, -60);

  return [
    {
      id: "kyoto",
      destination: "Kyoto",
      country: "Japan",
      startDate: kyotoStart,
      endDate: addDays(kyotoStart, 5),
      coverImage: covers.kyoto,
      activities: [
        { id: "k1", title: "Fushimi Inari at sunrise", date: kyotoStart, time: "06:30", notes: "Go early to beat the crowds", completed: false },
        { id: "k2", title: "Nishiki Market lunch", date: kyotoStart, time: "12:30", completed: false },
        { id: "k3", title: "Arashiyama bamboo grove", date: addDays(kyotoStart, 1), time: "08:00", completed: false },
        { id: "k4", title: "Tea ceremony in Gion", date: addDays(kyotoStart, 1), time: "16:00", notes: "Booked: Camellia Garden", completed: true },
        { id: "k5", title: "Day trip to Nara", date: addDays(kyotoStart, 3), time: "09:15", completed: false },
        { id: "k6", title: "Buy JR Pass", completed: true },
      ],
    },
    {
      id: "santorini",
      destination: "Santorini",
      country: "Greece",
      startDate: santoriniStart,
      endDate: addDays(santoriniStart, 6),
      coverImage: covers.santorini,
      activities: [
        { id: "s1", title: "Sunset in Oia", date: addDays(santoriniStart, 1), time: "19:45", completed: false },
        { id: "s2", title: "Catamaran cruise", date: addDays(santoriniStart, 2), time: "10:00", completed: false },
      ],
    },
    {
      id: "iceland",
      destination: "Reykjavík",
      country: "Iceland",
      startDate: icelandStart,
      endDate: addDays(icelandStart, 7),
      coverImage: covers.iceland,
      activities: [],
    },
    {
      id: "rome",
      destination: "Rome",
      country: "Italy",
      startDate: romeStart,
      endDate: addDays(romeStart, 4),
      coverImage: covers.rome,
      activities: [
        { id: "r1", title: "Colosseum underground tour", date: romeStart, time: "10:00", completed: true },
        { id: "r2", title: "Trastevere dinner", date: addDays(romeStart, 1), time: "20:30", completed: true },
      ],
    },
  ];
}
