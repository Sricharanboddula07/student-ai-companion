import { WelcomeHeader } from '@/components/dashboard/welcome-header';
import { PerformanceOverview } from '@/components/dashboard/performance-overview';
import { SubjectProgress } from '@/components/dashboard/subject-progress';
import { StudyStreaks } from '@/components/dashboard/study-streaks';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <WelcomeHeader />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <PerformanceOverview />
        <StudyStreaks />
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>My Learning</CardTitle>
          </CardHeader>
          <CardContent>
            <SubjectProgress />
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Ready to test your knowledge?</CardTitle>
          <CardDescription>
            Generate a new quiz to reinforce your learning and track your progress.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/quiz">
              Start a New Quiz
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
