// src/ai/flows/dynamic-compression-gating.ts
'use server';

/**
 * @fileOverview Implements dynamic compression/gating using AI to adjust audio volume based on acoustic events and user input.
 *
 * - dynamicCompressionGating - A function that applies dynamic compression/gating to an audio file.
 * - DynamicCompressionGatingInput - The input type for the dynamicCompressionGating function.
 * - DynamicCompressionGatingOutput - The return type for the dynamicCompressionGating function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DynamicCompressionGatingInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio file as a data URI that must include a MIME type and use Base64 encoding. Supported formats: MP3, WAV, FLAC, M4A, AAC, OGG, MP4, MOV. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  instrumentToReduce: z
    .string()
    .describe(
      'The specific instrument to reduce the volume of (e.g., vocals, guitar, drums).'
    ),
  reductionLevel: z
    .string()
    .describe(
      'The desired level of volume reduction (e.g., Low, Medium, High).'
    ),
});

export type DynamicCompressionGatingInput = z.infer<
  typeof DynamicCompressionGatingInputSchema
>;

const DynamicCompressionGatingOutputSchema = z.object({
  processedAudioDataUri: z
    .string()
    .describe(
      'The processed audio file with adjusted volume as a data URI, Base64 encoded in WAV format.'
    ),
  analysisSummary: z
    .string()
    .describe('Summary of the acoustic analysis and volume adjustments.'),
});

export type DynamicCompressionGatingOutput = z.infer<
  typeof DynamicCompressionGatingOutputSchema
>;

export async function dynamicCompressionGating(
  input: DynamicCompressionGatingInput
): Promise<DynamicCompressionGatingOutput> {
  return dynamicCompressionGatingFlow(input);
}

const dynamicCompressionGatingPrompt = ai.definePrompt({
  name: 'dynamicCompressionGatingPrompt',
  input: {schema: DynamicCompressionGatingInputSchema},
  output: {schema: DynamicCompressionGatingOutputSchema},
  prompt: `You are an AI audio engineer specializing in dynamic compression and gating.

You will analyze the provided audio, identify acoustic events related to the specified instrument, and apply dynamic volume adjustments based on the user-specified reduction level.

Instructions:
1.  Analyze the audio provided:
Audio: {{media url=audioDataUri}}
2.  Focus on the instrument specified: {{{instrumentToReduce}}}.
3.  Based on the analysis, reduce the volume of the identified instrument by the level indicated by the user: {{{reductionLevel}}}.
4.  Return the processed audio as a WAV format data URI and a summary of the acoustic analysis and applied volume adjustments.

Output:
Processed Audio (WAV data URI):
Analysis Summary:`,
});

const dynamicCompressionGatingFlow = ai.defineFlow(
  {
    name: 'dynamicCompressionGatingFlow',
    inputSchema: DynamicCompressionGatingInputSchema,
    outputSchema: DynamicCompressionGatingOutputSchema,
  },
  async input => {
    // TODO: Implement WaveNet AI for dynamic compression/gating here.
    // This placeholder currently returns the original audio.
    const {output} = await dynamicCompressionGatingPrompt(input);
    return output!;
  }
);
