import { Suspense } from "react";
import SchedulePageContent from "./schedule-content";

export default function SchedulePage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted-foreground">Loading schedule…</div>}>
      <SchedulePageContent />
    </Suspense>
  );
}
