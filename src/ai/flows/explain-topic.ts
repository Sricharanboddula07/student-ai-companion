'use server';

/**
 * @fileOverview An AI flow to explain a given topic.
 *
 * - explainTopic - A function that generates an explanation for a topic.
 * - ExplainTopicInput - The input type for the explainTopic function.
 * - ExplainTopicOutput - The return type for the explainTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainTopicInputSchema = z.object({
  topic: z.string().describe('The topic to be explained.'),
});
export type ExplainTopicInput = z.infer<typeof ExplainTopicInputSchema>;

const ExplainTopicOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A detailed explanation of the given topic.'),
});
export type ExplainTopicOutput = z.infer<typeof ExplainTopicOutputSchema>;

export async function explainTopic(
  input: ExplainTopicInput
): Promise<ExplainTopicOutput> {
  return explainTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainTopicPrompt',
  input: {schema: ExplainTopicInputSchema},
  output: {schema: ExplainTopicOutputSchema},
  prompt: `You are an expert educator. Your goal is to provide a clear, comprehensive, and detailed explanation of the given topic. The explanation should be well-structured, easy to understand for a learner, and cover the topic in detail.

Please structure your explanation in an organized manner. Use headings, subheadings, and bullet points to break down complex information and make it easy to follow.

Topic: {{{topic}}}

Please generate a detailed and thorough explanation.`,
});

const explainTopicFlow = ai.defineFlow(
  {
    name: 'explainTopicFlow',
    inputSchema: ExplainTopicInputSchema,
    outputSchema: ExplainTopicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
