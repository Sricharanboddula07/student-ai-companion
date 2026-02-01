'use server';

/**
 * @fileOverview AI-powered quiz generation tailored to the user's knowledge level.
 *
 * - generateAdaptiveQuiz - Generates a quiz based on the user's learning progress and identified knowledge gaps.
 * - GenerateAdaptiveQuizInput - The input type for the generateAdaptiveQuiz function.
 * - GenerateAdaptiveQuizOutput - The return type for the generateAdaptiveQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAdaptiveQuizInputSchema = z.object({
  topic: z.string().describe('The topic of the quiz.'),
  userKnowledgeLevel: z.string().describe('The user\u2019s current knowledge level of the topic (e.g., beginner, intermediate, advanced).'),
  learningObjectives: z.string().describe('The specific learning objectives the quiz should cover.'),
  numberOfQuestions: z.number().describe('The number of questions to include in the quiz.'),
});
export type GenerateAdaptiveQuizInput = z.infer<typeof GenerateAdaptiveQuizInputSchema>;

const GenerateAdaptiveQuizOutputSchema = z.object({
  quizQuestions: z.array(
    z.object({
      question: z.string().describe('The text of the quiz question.'),
      options: z.array(z.string()).describe('The possible answer options for the question.'),
      correctAnswer: z.string().describe('The correct answer to the question.'),
      difficulty: z.string().describe('Difficulty level of the question (e.g., easy, medium, hard).'),
    })
  ).describe('The generated quiz questions.'),
});
export type GenerateAdaptiveQuizOutput = z.infer<typeof GenerateAdaptiveQuizOutputSchema>;

export async function generateAdaptiveQuiz(input: GenerateAdaptiveQuizInput): Promise<GenerateAdaptiveQuizOutput> {
  return generateAdaptiveQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdaptiveQuizPrompt',
  input: {schema: GenerateAdaptiveQuizInputSchema},
  output: {schema: GenerateAdaptiveQuizOutputSchema},
  prompt: `You are an AI quiz generator that creates quizzes tailored to the user's knowledge level.

  Generate a quiz on the following topic: {{topic}}
  The user's current knowledge level is: {{userKnowledgeLevel}}
  The quiz should cover the following learning objectives: {{learningObjectives}}
  Include the following number of questions: {{numberOfQuestions}}

  Each question should include the question text, possible answer options, the correct answer, and the difficulty level.
  The difficulty level should be appropriate for the user's current knowledge level. Vary the difficulty to ensure questions align with the user's current knowledge level.

  Make sure the quiz is formatted as a JSON object that matches this schema:
  {
    "quizQuestions": [
      {
        "question": "string",
        "options": ["string", "string", "string", "string"],
        "correctAnswer": "string",
        "difficulty": "string"
      }
    ]
  }
`,
});

const generateAdaptiveQuizFlow = ai.defineFlow(
  {
    name: 'generateAdaptiveQuizFlow',
    inputSchema: GenerateAdaptiveQuizInputSchema,
    outputSchema: GenerateAdaptiveQuizOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
