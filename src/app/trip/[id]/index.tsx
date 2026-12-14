import { useLocalSearchParams } from "expo-router";

import { TripDetail } from "@/screens/trip";

export default function TripRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <TripDetail tripId={id} />;
}
