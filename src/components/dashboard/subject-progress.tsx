'use client';

import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/use-auth';
import { useMemo } from 'react';

const subjectNames = ['Algebra', 'Calculus', 'Statistics', 'Geometry'];

const generateSubjectData = (uid: string) => {
  const hash = uid.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return subjectNames.map((name, index) => {
    const progress = (hash * (index + 1) * 31) % 101; // Progress between 0 and 100
    return { name, progress };
  });
};

export function SubjectProgress() {
  const { user } = useAuth();
  
  const subjects = useMemo(() => {
    if (user?.uid) {
      return generateSubjectData(user.uid);
    }
    return subjectNames.map(name => ({ name, progress: 0 }));
  }, [user?.uid]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {subjects.map((subject) => (
        <div key={subject.name}>
          <div className="mb-2 flex justify-between">
            <span className="font-medium">{subject.name}</span>
            <span className="text-sm text-muted-foreground">{subject.progress}%</span>
          </div>
          <Progress value={subject.progress} className="h-2" />
        </div>
      ))}
    </div>
  );
}
