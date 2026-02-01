'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { handleGenerateQuiz } from '@/lib/actions';
import { Quiz } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '../ui/progress';
import { useToast } from '@/hooks/use-toast';

// Schemas and types
const formSchema = z.object({
  topic: z.string().min(2, 'Topic must be at least 2 characters.'),
  knowledgeLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  numQuestions: z.coerce.number().min(1, 'Please enter at least 1 question.').max(10, 'You can generate a maximum of 10 questions.'),
});

type FormValues = z.infer<typeof formSchema>;

// Quiz Client Component
export function QuizClient() {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: 'Algebra',
      knowledgeLevel: 'beginner',
      numQuestions: 5,
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setQuiz(null);
    const { quiz, error } = await handleGenerateQuiz({
      topic: values.topic,
      userKnowledgeLevel: values.knowledgeLevel,
      learningObjectives: `Assess knowledge on ${values.topic}`,
      numberOfQuestions: values.numQuestions,
    });
    setIsLoading(false);

    if (error || !quiz) {
      toast({
        title: 'Error Generating Quiz',
        description: error || 'An unknown error occurred.',
        variant: 'destructive',
      });
      return;
    }
    setQuiz(quiz);
  }

  const handleRestart = () => {
    setQuiz(null);
    form.reset();
  };

  if (quiz) {
    return <QuizSession quiz={quiz} onRestart={handleRestart} />;
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="topic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Topic</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Photosynthesis" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="knowledgeLevel"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Knowledge Level</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your knowledge level" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="numQuestions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of Questions</FormLabel>
              <FormControl>
                <Input type="number" min="1" max="10" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading} className="bg-accent hover:bg-accent/90">
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Generate Quiz
        </Button>
      </form>
    </Form>
  );
}

// Quiz Session Component
function QuizSession({ quiz, onRestart }: { quiz: Quiz; onRestart: () => void }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  const form = useForm(); // Create a dummy form context

  const currentQuestion = quiz.quizQuestions[currentQuestionIndex];

  const handleAnswerSelect = (answer: string) => {
    if (isFinished) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestionIndex]: answer }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const score = quiz.quizQuestions.reduce((acc, question, index) => {
      return selectedAnswers[index] === question.correctAnswer ? acc + 1 : acc;
    }, 0);
    return <QuizResults score={score} total={quiz.quizQuestions.length} onRestart={onRestart} />;
  }

  const selectedAnswer = selectedAnswers[currentQuestionIndex];

  return (
    <Form {...form}>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {quiz.quizQuestions.length}</p>
          <Progress value={((currentQuestionIndex + 1) / quiz.quizQuestions.length) * 100} className="h-2 flex-1"/>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Question {currentQuestionIndex + 1}</CardTitle>
            <p className="text-lg font-semibold pt-2">{currentQuestion.question}</p>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect} className="space-y-2">
              {currentQuestion.options.map((option, i) => (
                <FormItem key={i} className="flex items-center space-x-3 space-y-0 rounded-md border p-4 transition-colors hover:bg-secondary/50 has-[:checked]:border-primary has-[:checked]:bg-secondary">
                  <FormControl>
                    <RadioGroupItem value={option} id={`${currentQuestionIndex}-${i}`} />
                  </FormControl>
                  <FormLabel htmlFor={`${currentQuestionIndex}-${i}`} className="font-normal w-full cursor-pointer">{option}</FormLabel>
                </FormItem>
              ))}
            </RadioGroup>
          </CardContent>
          <CardFooter>
            <Button onClick={handleNext} disabled={!selectedAnswer}>
              {currentQuestionIndex < quiz.quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </Form>
  );
}

// Quiz Results Component
function QuizResults({ score, total, onRestart }: { score: number; total: number; onRestart: () => void }) {
  const percentage = Math.round((score / total) * 100);
  return (
    <div className="text-center space-y-4 flex flex-col items-center">
      <h2 className="text-2xl font-bold font-headline">Quiz Complete!</h2>
      <p className="text-xl">Your Score:</p>
      <p className="text-6xl font-bold text-primary">{percentage}%</p>
      <p className="text-muted-foreground">You answered {score} out of {total} questions correctly.</p>
      <Button onClick={onRestart} variant="outline">Take Another Quiz</Button>
    </div>
  );
}
