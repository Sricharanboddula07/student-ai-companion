'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';
import { handleExplainTopic, handleSummarizeText } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  topic: z.string().min(2, { message: 'Topic must be at least 2 characters.' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function NotesPage() {
  const [fullExplanation, setFullExplanation] = useState('');
  const [displayContent, setDisplayContent] = useState('');
  const [isSummarized, setIsSummarized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setFullExplanation('');
    setDisplayContent('');
    setIsSummarized(false);

    const { explanation, error } = await handleExplainTopic({
      topic: values.topic,
    });

    setIsLoading(false);

    if (error || !explanation) {
      toast({
        title: 'Error Generating Explanation',
        description: error || 'An unknown error occurred.',
        variant: 'destructive',
      });
      return;
    }
    setFullExplanation(explanation);
    setDisplayContent(explanation);
  }

  async function toggleSummary() {
    if (isSummarized) {
      setDisplayContent(fullExplanation);
      setIsSummarized(false);
    } else {
      setIsSummarizing(true);
      const { summary, error } = await handleSummarizeText({ textToSummarize: fullExplanation });
      setIsSummarizing(false);
      if (error || !summary) {
        toast({
          title: 'Error Generating Summary',
          description: error || 'An unknown error occurred.',
          variant: 'destructive',
        });
        return;
      }
      setDisplayContent(summary);
      setIsSummarized(true);
    }
  }


  return (
    <div className="grid gap-6 max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">AI-Powered Notes</CardTitle>
          <CardDescription>
            Enter a topic and get a detailed explanation to jumpstart your learning.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., The French Revolution" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Explanation
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || displayContent) && (
        <Card>
          <CardHeader>
            <CardTitle>Explanation</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap">
                {displayContent}
              </div>
            )}
             {fullExplanation && !isLoading && (
              <div className="mt-4">
                <Button onClick={toggleSummary} variant="outline" disabled={isSummarizing}>
                  {isSummarizing ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : isSummarized ? (
                    'Show Full Explanation'
                  ) : (
                    'Summarize'
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
