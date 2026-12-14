import { useLocalSearchParams } from "expo-router";

import { ActivityEditor } from "@/screens/activity-editor";

/** Add an activity, or edit one with ?activityId=. */
export default function ActivityEditorRoute() {
  const { id, date, activityId } = useLocalSearchParams<{ id: string; date?: string; activityId?: string }>();
  return <ActivityEditor tripId={id} initialDate={date} activityId={activityId} />;
}
