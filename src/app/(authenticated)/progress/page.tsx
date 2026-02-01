import { Achievements } from '@/components/progress/achievements';
import { OverallProgress } from '@/components/progress/overall-progress';

export default function ProgressPage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">My Progress</h1>
        <p className="text-muted-foreground">Visualize your growth and celebrate milestones.</p>
      </div>
      <OverallProgress />
      <Achievements />
    </div>
  );
}
