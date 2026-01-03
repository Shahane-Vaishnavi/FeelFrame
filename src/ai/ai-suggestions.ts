'use server';
/**
 * @fileOverview AI-powered suggestions based on user mood.
 *
 * - getAISuggestions - A function that retrieves AI suggestions based on mood.
 * - AISuggestionsInput - The input type for the getAISuggestions function.
 * - AISuggestionsOutput - The return type for the getAISuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISuggestionsInputSchema = z.object({
  mood: z.string().describe('The current mood of the user.'),
});
export type AISuggestionsInput = z.infer<typeof AISuggestionsInputSchema>;

const AISuggestionsOutputSchema = z.object({
  motivationalQuote: z.string().describe('A motivational quote tailored to the user\'s mood.'),
  breathingExercise: z.string().describe('A breathing exercise to help the user manage their mood.'),
  recommendedTasks: z.string().describe('A list of recommended tasks based on the user\'s mood.'),
  energyLevel: z.string().describe('A suggestion to adjust energy level'),
});
export type AISuggestionsOutput = z.infer<typeof AISuggestionsOutputSchema>;

export async function getAISuggestions(input: AISuggestionsInput): Promise<AISuggestionsOutput> {
  return aiSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSuggestionsPrompt',
  input: {schema: AISuggestionsInputSchema},
  output: {schema: AISuggestionsOutputSchema},
  prompt: `Based on the user's current mood: {{{mood}}}, provide the following suggestions:

1.  A motivational quote tailored to the user's mood.
2.  A breathing exercise to help the user manage their mood.
3.  A list of recommended tasks based on the user's mood.
4.  A suggestion to adjust energy level. For example, if the user is sad, suggest they take a walk outside.

Output the reponse as a valid JSON.`,
});

const aiSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiSuggestionsFlow',
    inputSchema: AISuggestionsInputSchema,
    outputSchema: AISuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
