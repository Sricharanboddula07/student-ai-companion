'use client';

import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { useMemo } from 'react';

const subjectDetails = [
  { name: 'Algebra', total: 60 },
  { name: 'Calculus', total: 50 },
  { name: 'Statistics', total: 30 },
  { name: 'Geometry', total: 50 },
];

const generateSubjectData = (uid: string) => {
  const hash = uid.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return subjectDetails.map((subject, index) => {
    const progress = (hash * (index + 1) * 41) % 101;
    const completed = Math.floor((progress / 100) * subject.total);
    return { ...subject, progress, completed };
  });
};


export function OverallProgress() {
  const { user } = useAuth();
  
  const subjects = useMemo(() => {
    if (user?.uid) {
      return generateSubjectData(user.uid);
    }
    return subjectDetails.map(subject => ({...subject, progress: 0, completed: 0}));
  }, [user?.uid]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Subject Mastery</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        {subjects.map((subject) => (
          <div key={subject.name} className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">{subject.name}</h3>
            <Progress value={subject.progress} className="h-3" />
            <p className="text-sm text-muted-foreground">
              {subject.completed} / {subject.total} lessons completed
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
