'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { useAuth } from '@/hooks/use-auth';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';
import { useMemo } from 'react';

const chartConfig = {
  score: {
    label: 'Quiz Score',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

const generateChartData = (uid: string) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  // Simple hash function to get a starting point
  const hash = uid.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return days.map((day, index) => {
    // Generate pseudo-random scores based on UID hash
    const score = (hash * (index + 1) * 31) % 40 + 60; // Scores between 60 and 99
    return { day, score };
  });
};


export function PerformanceOverview() {
  const { user } = useAuth();

  const chartData = useMemo(() => {
    if (user?.uid) {
      return generateChartData(user.uid);
    }
    return [];
  }, [user?.uid]);

  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>Weekly Performance</CardTitle>
        <CardDescription>Your average quiz scores for the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart data={chartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              domain={[0, 100]}
              stroke="hsl(var(--muted-foreground))"
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <Bar dataKey="score" fill="var(--color-score)" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
