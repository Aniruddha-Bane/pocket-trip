import { useLocalSearchParams } from "expo-router";

import { TripEditor } from "@/screens/trip-editor";

/** Create a trip (optionally from an Explore idea) or edit one with ?id=. */
export default function TripEditorRoute() {
  const { id, idea } = useLocalSearchParams<{ id?: string; idea?: string }>();
  return <TripEditor tripId={id} ideaId={idea} />;
}
