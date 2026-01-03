'use server';

/**
 * @fileOverview This file defines the Genkit flow for analyzing mood from voice input.
 *
 * The flow takes voice input as a WAV data URI, analyzes it to detect the user's mood, and returns
 * an emotion analysis including the emotion name, confidence score, and a representative emoji.
 *
 * @interface MoodDetectionVoiceInput - Defines the input schema for the flow, which includes the voice data URI.
 * @interface MoodDetectionVoiceOutput - Defines the output schema for the flow, which includes the emotion name, confidence score, and emoji.
 * @function analyzeMoodFromVoice - The main exported function that calls the mood detection flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MoodDetectionVoiceInputSchema = z.object({
  voiceDataUri: z
    .string()
    .describe(
      'Voice input as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type MoodDetectionVoiceInput = z.infer<typeof MoodDetectionVoiceInputSchema>;

const MoodDetectionVoiceOutputSchema = z.object({
  emotionName: z.string().describe('The detected emotion name (e.g., happy, sad, angry).'),
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence score of the detected emotion, ranging from 0 to 1.'),
  emoji: z.string().describe('A representative emoji for the detected emotion.'),
});
export type MoodDetectionVoiceOutput = z.infer<typeof MoodDetectionVoiceOutputSchema>;

export async function analyzeMoodFromVoice(input: MoodDetectionVoiceInput): Promise<MoodDetectionVoiceOutput> {
  return moodDetectionVoiceFlow(input);
}

const moodDetectionVoicePrompt = ai.definePrompt({
  name: 'moodDetectionVoicePrompt',
  input: {schema: MoodDetectionVoiceInputSchema},
  output: {schema: MoodDetectionVoiceOutputSchema},
  prompt: `Analyze the user's mood from the following voice input. The voice input is provided as a data URI.

Voice Input: {{media url=voiceDataUri}}

Determine the emotion name, confidence score (between 0 and 1), and a representative emoji.  Ensure the output is valid JSON adhering to the schema.

Output format: {}`,
});

const moodDetectionVoiceFlow = ai.defineFlow(
  {
    name: 'moodDetectionVoiceFlow',
    inputSchema: MoodDetectionVoiceInputSchema,
    outputSchema: MoodDetectionVoiceOutputSchema,
  },
  async input => {
    const {output} = await moodDetectionVoicePrompt(input);
    return output!;
  }
);
