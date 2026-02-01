'use server';

/**
 * @fileOverview This flow adjusts the difficulty of learning content based on the learner's performance.
 *
 * - adjustContentDifficulty - A function that adjusts content difficulty.
 * - AdjustContentDifficultyInput - The input type for the adjustContentDifficulty function.
 * - AdjustContentDifficultyOutput - The return type for the adjustContentDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustContentDifficultyInputSchema = z.object({
  performanceSummary: z
    .string()
    .describe(
      'A summary of the learner\'s performance in recent quizzes and exercises.'
    ),
  currentDifficulty: z
    .string()
    .describe('The current difficulty level of the learning content.'),
  learningGoals: z
    .string()
    .describe('The learner\'s goals for the current study session.'),
});
export type AdjustContentDifficultyInput = z.infer<
  typeof AdjustContentDifficultyInputSchema
>;

const AdjustContentDifficultyOutputSchema = z.object({
  newDifficulty: z
    .string()
    .describe('The adjusted difficulty level of the learning content.'),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the adjusted difficulty level, explaining why the change was made.'
    ),
});
export type AdjustContentDifficultyOutput = z.infer<
  typeof AdjustContentDifficultyOutputSchema
>;

export async function adjustContentDifficulty(
  input: AdjustContentDifficultyInput
): Promise<AdjustContentDifficultyOutput> {
  return adjustContentDifficultyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustContentDifficultyPrompt',
  input: {schema: AdjustContentDifficultyInputSchema},
  output: {schema: AdjustContentDifficultyOutputSchema},
  prompt: `You are an AI learning assistant that adapts the difficulty of learning content based on a learner's performance.

  Based on the learner's performance summary, current difficulty, and learning goals, determine the new difficulty level and explain your reasoning.

  Learner Performance Summary: {{{performanceSummary}}}
Current Difficulty: {{{currentDifficulty}}}
  Learning Goals: {{{learningGoals}}}

  New Difficulty: 
Reasoning: `,
});

const adjustContentDifficultyFlow = ai.defineFlow(
  {
    name: 'adjustContentDifficultyFlow',
    inputSchema: AdjustContentDifficultyInputSchema,
    outputSchema: AdjustContentDifficultyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
