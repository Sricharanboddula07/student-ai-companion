'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const today = new Date();
const initialStudyEvents = [
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate()), title: 'Maths Quiz', topic: 'Algebra' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2), title: 'Calculus Quiz Prep', topic: 'Calculus' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4), title: 'Algebra Chapter 5', topic: 'Algebra' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5), title: 'Statistics Project', topic: 'Statistics' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 9), title: 'Geometry Review', topic: 'Geometry' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4), title: 'Review last quiz', topic: 'General' },
];

export function StudyCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [studyEvents, setStudyEvents] = useState(initialStudyEvents);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const selectedDayEvents = studyEvents.filter(
    (event) => date && format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
  ).sort((a,b) => a.title.localeCompare(b.title));

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date) return;

    const form = e.currentTarget;
    const titleInput = form.elements.namedItem('title') as HTMLInputElement;
    const topicInput = form.elements.namedItem('topic') as HTMLInputElement;

    const newTask = {
      date: date,
      title: titleInput.value,
      topic: topicInput.value,
    };

    setStudyEvents([...studyEvents, newTask]);
    setIsDialogOpen(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardContent className="p-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="p-4 w-full"
            modifiers={{
              studyDay: studyEvents.map((event) => event.date),
            }}
            modifiersStyles={{
              studyDay: {
                borderWidth: '2px',
                borderColor: 'hsl(var(--primary))',
              },
            }}
          />
        </CardContent>
      </Card>
      <Card className="lg:col-span-1">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>
                Tasks for
              </CardTitle>
              <CardDescription>
                {date ? format(date, 'MMMM do, yyyy') : '...'}
              </CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>Add Task</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Task for {date ? format(date, 'MMMM do') : ''}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddTask} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Task Title</Label>
                      <Input id="title" name="title" required placeholder="e.g. Complete Chapter 3" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="topic">Topic</Label>
                      <Input id="topic" name="topic" required placeholder="e.g. Algebra" />
                    </div>
                  <DialogFooter>
                    <Button type="submit">Save Task</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {selectedDayEvents.length > 0 ? (
            <ul className="space-y-4">
              {selectedDayEvents.map((event, index) => (
                <li key={index} className="flex items-start gap-4">
                   <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                   <div className="flex-1">
                      <p className="font-semibold">{event.title}</p>
                      <Badge variant="secondary">{event.topic}</Badge>
                   </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center text-muted-foreground py-8">
                <p>No study tasks scheduled for this day.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
