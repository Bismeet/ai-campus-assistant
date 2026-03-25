'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating AI-powered study summaries or insights.
 *
 * - generateStudySummary - A function that prompts the AI to summarize study materials or generate key insights.
 * - GenerateStudySummaryInput - The input type for the generateStudySummary function.
 * - GenerateStudySummaryOutput - The return type for the generateStudySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStudySummaryInputSchema = z.object({
  topic: z.string().describe('The main topic or subject for the summary.'),
  studyMaterial: z
    .string()
    .optional()
    .describe(
      'Optional: The study material (e.g., text, notes) to be summarized. If not provided, the AI will generate insights based on the topic.'
    ),
});
export type GenerateStudySummaryInput = z.infer<
  typeof GenerateStudySummaryInputSchema
>;

const GenerateStudySummaryOutputSchema = z.object({
  summary: z.string().describe('The AI-generated summary or key insights.'),
});
export type GenerateStudySummaryOutput = z.infer<
  typeof GenerateStudySummaryOutputSchema
>;

export async function generateStudySummary(
  input: GenerateStudySummaryInput
): Promise<GenerateStudySummaryOutput> {
  return aiGeneratedStudySummariesFlow(input);
}

const studySummaryPrompt = ai.definePrompt({
  name: 'studySummaryPrompt',
  input: {schema: GenerateStudySummaryInputSchema},
  output: {schema: GenerateStudySummaryOutputSchema},
  prompt: `You are an AI study assistant. Your goal is to help students understand complex topics and retain information.

Task: Provide a concise summary or key insights for the given topic.

Instructions:
- If 'studyMaterial' is provided, summarize the material, extracting key concepts and important details related to the 'topic'.
- If 'studyMaterial' is NOT provided, generate key insights, explanations, and important facts about the 'topic' from your general knowledge.
- Focus on clarity, conciseness, and educational value.
- Ensure the output is well-structured and easy to understand for a student.

Topic: {{{topic}}}
{{#if studyMaterial}}
Study Material: {{{studyMaterial}}}
{{/if}}`,
});

const aiGeneratedStudySummariesFlow = ai.defineFlow(
  {
    name: 'aiGeneratedStudySummariesFlow',
    inputSchema: GenerateStudySummaryInputSchema,
    outputSchema: GenerateStudySummaryOutputSchema,
  },
  async input => {
    const {output} = await studySummaryPrompt(input);
    return output!;
  }
);
