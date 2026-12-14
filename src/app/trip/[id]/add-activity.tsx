import { useLocalSearchParams } from "expo-router";

import { NewActivity } from "@/screens/new-activity";

export default function AddActivityRoute() {
  const { id, date } = useLocalSearchParams<{ id: string; date?: string }>();
  return <NewActivity tripId={id} initialDate={date} />;
}
