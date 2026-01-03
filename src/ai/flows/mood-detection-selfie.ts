'use server';
/**
 * @fileOverview Mood detection flow using selfie image analysis.
 *
 * - detectMoodFromSelfie - A function that handles mood detection from a selfie.
 * - DetectMoodFromSelfieInput - The input type for the detectMoodFromSelfie function.
 * - DetectMoodFromSelfieOutput - The return type for the detectMoodFromSelfie function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectMoodFromSelfieInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A selfie photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectMoodFromSelfieInput = z.infer<typeof DetectMoodFromSelfieInputSchema>;

const DetectMoodFromSelfieOutputSchema = z.object({
  emotion: z.string().describe('The detected emotion (e.g., happy, sad, angry).'),
  confidenceScore: z.number().describe('The confidence score of the detected emotion (0-1).'),
  emoji: z.string().describe('An emoji representing the detected emotion.'),
});
export type DetectMoodFromSelfieOutput = z.infer<typeof DetectMoodFromSelfieOutputSchema>;

export async function detectMoodFromSelfie(input: DetectMoodFromSelfieInput): Promise<DetectMoodFromSelfieOutput> {
  return detectMoodFromSelfieFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectMoodFromSelfiePrompt',
  input: {schema: DetectMoodFromSelfieInputSchema},
  output: {schema: DetectMoodFromSelfieOutputSchema},
  prompt: `Analyze the user's facial expression in the provided selfie to determine their mood.\n\nProvide the detected emotion, a confidence score (0-1), and an emoji representing the emotion.\n\nSelfie: {{media url=photoDataUri}}\n\nRespond in JSON format:\n{
  "emotion": "<detected_emotion>",
  "confidenceScore": <confidence_score>,
  "emoji": "<emotion_emoji>"
}`,
});

const detectMoodFromSelfieFlow = ai.defineFlow(
  {
    name: 'detectMoodFromSelfieFlow',
    inputSchema: DetectMoodFromSelfieInputSchema,
    outputSchema: DetectMoodFromSelfieOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
