'use client';

import { useAuth } from '@/hooks/use-auth';

export function WelcomeHeader() {
  const { user } = useAuth();
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Welcome back, {user?.displayName || 'Learner'}!
      </h1>
      <p className="text-muted-foreground">
        Here's a snapshot of your learning journey today.
      </p>
    </div>
  );
}
