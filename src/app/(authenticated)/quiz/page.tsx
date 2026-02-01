import { QuizClient } from '@/components/quiz/quiz-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function QuizPage() {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Interactive AI Quiz</CardTitle>
          <CardDescription>
            Select a topic and difficulty to start a personalized quiz generated just for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <QuizClient />
        </CardContent>
      </Card>
    </div>
  );
}
