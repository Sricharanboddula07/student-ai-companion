'use client';

import { Award, Star, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { useMemo } from 'react';

const allAchievements = [
  { id: 'first_quiz', icon: Award, title: 'First Quiz', description: 'Completed your first quiz.' },
  { id: 'quick_learner', icon: Zap, title: 'Quick Learner', description: 'Mastered a topic in under an hour.' },
  { id: 'top_scorer', icon: Star, title: 'Top Scorer', description: 'Scored 90% or higher on a quiz.' },
  { id: 'algebra_master', icon: Award, title: 'Algebra Master', description: 'Completed all algebra lessons.' },
  { id: 'streak_10', icon: Zap, title: 'Study Streak x10', description: 'Maintained a 10-day study streak.' },
  { id: 'perfect_score', icon: Star, title: 'Perfect Score', description: 'Scored 100% on a quiz.' },
];

const getAchievements = (uid: string) => {
  const hash = uid.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  // Pseudo-randomly award achievements based on UID
  return allAchievements.map((ach, index) => ({
    ...ach,
    achieved: (hash * (index + 1)) % (index + 2) === 0, // More likely to achieve earlier achievements
  }));
};

export function Achievements() {
  const { user } = useAuth();
  
  const achievements = useMemo(() => {
    if (user?.uid) {
      return getAchievements(user.uid);
    }
    return allAchievements.map(ach => ({...ach, achieved: false}));
  }, [user?.uid]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Achievements</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((ach) => (
          <div
            key={ach.title}
            className={`flex items-center gap-4 rounded-lg border p-4 transition-opacity ${
              ach.achieved ? 'bg-card' : 'bg-muted/50 opacity-60'
            }`}
          >
            <div className={`flex items-center justify-center rounded-lg p-3 ${ach.achieved ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
              <ach.icon className="size-6" />
            </div>
            <div>
              <p className="font-semibold">{ach.title}</p>
              <p className="text-sm text-muted-foreground">{ach.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
