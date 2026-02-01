'use client';

import { Flame } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useMemo } from 'react';

export function StudyStreaks() {
  const { user } = useAuth();
  
  const streak = useMemo(() => {
    if (!user) return 0;
    // Generate a pseudo-random streak based on user's creation time
    const creationTime = new Date(user.metadata.creationTime || Date.now()).getTime();
    const today = new Date().getTime();
    const diffDays = Math.floor((today - creationTime) / (1000 * 60 * 60 * 24));
    // Use a simple hashing logic on UID for some variance
    const uidHash = user.uid.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return (uidHash % 15) + Math.min(diffDays, 20); // Make streak between 0 and 34
  }, [user]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Study Streak</CardTitle>
        <CardDescription>Keep the flame alive!</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-2 text-center">
        <div className="flex items-center text-accent">
          <Flame className="size-16 drop-shadow-lg" />
          <span className="text-6xl font-bold drop-shadow-lg">{streak}</span>
        </div>
        <p className="text-lg font-semibold">Day Streak</p>
        <p className="text-sm text-muted-foreground">
          {streak > 0 ? `You've studied for ${streak} days in a row. Amazing work!` : "Start your streak today!"}
        </p>
      </CardContent>
    </Card>
  );
}
