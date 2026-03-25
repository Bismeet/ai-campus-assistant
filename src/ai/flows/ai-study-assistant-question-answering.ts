'use server';
/**
 * @fileOverview An AI study assistant that answers specific questions from students.
 *
 * - aiStudyAssistantQuestionAnswering - A function that handles the AI's question answering process.
 * - AIStudyAssistantQuestionAnsweringInput - The input type for the aiStudyAssistantQuestionAnswering function.
 * - AIStudyAssistantQuestionAnsweringOutput - The return type for the aiStudyAssistantQuestionAnswering function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIStudyAssistantQuestionAnsweringInputSchema = z.object({
  question: z.string().describe('The student\'s question about a study topic or concept.'),
});
export type AIStudyAssistantQuestionAnsweringInput = z.infer<
  typeof AIStudyAssistantQuestionAnsweringInputSchema
>;

const AIStudyAssistantQuestionAnsweringOutputSchema = z.object({
  answer: z.string().describe('A clear, concise, and relevant answer or explanation to the student\'s question.'),
});
export type AIStudyAssistantQuestionAnsweringOutput = z.infer<
  typeof AIStudyAssistantQuestionAnsweringOutputSchema
>;

export async function aiStudyAssistantQuestionAnswering(
  input: AIStudyAssistantQuestionAnsweringInput
): Promise<AIStudyAssistantQuestionAnsweringOutput> {
  return aiStudyAssistantQuestionAnsweringFlow(input);
}

const aiStudyAssistantQuestionAnsweringPrompt = ai.definePrompt({
  name: 'aiStudyAssistantQuestionAnsweringPrompt',
  input: {schema: AIStudyAssistantQuestionAnsweringInputSchema},
  output: {schema: AIStudyAssistantQuestionAnsweringOutputSchema},
  prompt: `You are a helpful and knowledgeable AI study assistant. Your primary goal is to provide clear, concise, and relevant answers or explanations to student questions.
Help the student quickly understand information and clarify any doubts they might have.

Question: {{{question}}}`,
});

const aiStudyAssistantQuestionAnsweringFlow = ai.defineFlow(
  {
    name: 'aiStudyAssistantQuestionAnsweringFlow',
    inputSchema: AIStudyAssistantQuestionAnsweringInputSchema,
    outputSchema: AIStudyAssistantQuestionAnsweringOutputSchema,
  },
  async input => {
    const {output} = await aiStudyAssistantQuestionAnsweringPrompt(input);
    return output!;
  }
);
