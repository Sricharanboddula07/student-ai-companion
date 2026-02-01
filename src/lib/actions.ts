'use server';

import { generateAdaptiveQuiz, GenerateAdaptiveQuizInput } from '@/ai/flows/generate-adaptive-quiz';
import { explainTopic, ExplainTopicInput } from '@/ai/flows/explain-topic';
import { summarizeText, SummarizeTextInput } from '@/ai/flows/summarize-text';
import { Quiz } from '@/lib/types';

export async function handleGenerateQuiz(
  input: GenerateAdaptiveQuizInput
): Promise<{ quiz?: Quiz; error?: string }> {
  try {
    const quiz = await generateAdaptiveQuiz(input);
    if (!quiz || !quiz.quizQuestions || quiz.quizQuestions.length === 0) {
      return { error: 'Failed to generate quiz. The AI returned no questions.' };
    }
    return { quiz };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { error: `An unexpected error occurred while generating the quiz. ${errorMessage}` };
  }
}

export async function handleExplainTopic(
  input: ExplainTopicInput
): Promise<{ explanation?: string; error?: string }> {
  try {
    const result = await explainTopic(input);
    if (!result || !result.explanation) {
      return { error: 'Failed to generate explanation. The AI returned no content.' };
    }
    return { explanation: result.explanation };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { error: `An unexpected error occurred while generating the explanation. ${errorMessage}` };
  }
}

export async function handleSummarizeText(
  input: SummarizeTextInput
): Promise<{ summary?: string; error?: string }> {
  try {
    const result = await summarizeText(input);
    if (!result || !result.summary) {
      return { error: 'Failed to generate summary. The AI returned no content.' };
    }
    return { summary: result.summary };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { error: `An unexpected error occurred while generating the summary. ${errorMessage}` };
  }
}
