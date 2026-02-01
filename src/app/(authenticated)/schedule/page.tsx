import { StudyCalendar } from '@/components/schedule/study-calendar';

export default function SchedulePage() {
  return (
    <div className="grid gap-6">
       <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Study Schedule</h1>
        <p className="text-muted-foreground">Your personalized plan to stay on track.</p>
      </div>
      <StudyCalendar />
    </div>
  );
}
