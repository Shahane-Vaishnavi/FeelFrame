'use server';

/**
 * @fileOverview Analyzes user mood from text input.
 *
 * - analyzeMoodFromText - A function that takes text input and returns the detected mood with confidence score and emoji.
 * - MoodDetectionTextInput - The input type for the analyzeMoodFromText function.
 * - MoodDetectionTextOutput - The return type for the analyzeMoodFromText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MoodDetectionTextInputSchema = z.object({
  text: z.string().describe('The text input representing the user\'s mood.'),
});
export type MoodDetectionTextInput = z.infer<typeof MoodDetectionTextInputSchema>;

const MoodDetectionTextOutputSchema = z.object({
  emotion: z.string().describe('The detected emotion (e.g., happy, sad, stressed).'),
  confidenceScore: z.number().describe('The confidence score of the detected emotion (0 to 1).'),
  emoji: z.string().describe('An emoji representing the detected emotion.'),
});
export type MoodDetectionTextOutput = z.infer<typeof MoodDetectionTextOutputSchema>;

export async function analyzeMoodFromText(input: MoodDetectionTextInput): Promise<MoodDetectionTextOutput> {
  return analyzeMoodFromTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moodDetectionTextPrompt',
  input: {schema: MoodDetectionTextInputSchema},
  output: {schema: MoodDetectionTextOutputSchema},
  prompt: `Analyze the sentiment of the following text and determine the user's mood. Provide the emotion, a confidence score (0 to 1), and an emoji representing the mood.\n\nText: {{{text}}}\n\nOutput format: JSON`,
});

const analyzeMoodFromTextFlow = ai.defineFlow(
  {
    name: 'analyzeMoodFromTextFlow',
    inputSchema: MoodDetectionTextInputSchema,
    outputSchema: MoodDetectionTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
