'use server';

/**
 * @fileOverview Extracts key audio features from an audio file using AI.
 *
 * - extractAudioFeatures - A function that handles the audio feature extraction process.
 * - ExtractAudioFeaturesInput - The input type for the extractAudioFeatures function.
 * - ExtractAudioFeaturesOutput - The return type for the extractAudioFeatures function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractAudioFeaturesInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio file as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractAudioFeaturesInput = z.infer<typeof ExtractAudioFeaturesInputSchema>;

const ExtractAudioFeaturesOutputSchema = z.object({
  bpm: z.number().describe('The estimated BPM (beats per minute) of the audio.'),
  pitch: z.string().describe('The overall pitch or key of the audio.'),
  transientCharacteristics: z
    .string()
    .describe('Description of the transient characteristics of the audio.'),
});
export type ExtractAudioFeaturesOutput = z.infer<typeof ExtractAudioFeaturesOutputSchema>;

export async function extractAudioFeatures(input: ExtractAudioFeaturesInput): Promise<ExtractAudioFeaturesOutput> {
  return extractAudioFeaturesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractAudioFeaturesPrompt',
  input: {schema: ExtractAudioFeaturesInputSchema},
  output: {schema: ExtractAudioFeaturesOutputSchema},
  prompt: `You are an expert audio engineer. Analyze the audio file provided and extract the following features:\n\n- BPM (Beats Per Minute): Estimate the tempo of the audio.\n- Pitch: Determine the overall key or pitch of the audio.\n- Transient Characteristics: Describe the prominent transient characteristics (e.g., sharp attacks, percussive elements, sustain). Be concise.\n\nAudio: {{media url=audioDataUri}}\n\nProvide the results in JSON format.`,
});

const extractAudioFeaturesFlow = ai.defineFlow(
  {
    name: 'extractAudioFeaturesFlow',
    inputSchema: ExtractAudioFeaturesInputSchema,
    outputSchema: ExtractAudioFeaturesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
