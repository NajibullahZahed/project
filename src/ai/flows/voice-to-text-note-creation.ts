'use server';
/**
 * @fileOverview A Genkit flow for converting speech to text, allowing users to dictate notes hands-free.
 *
 * - voiceToTextNoteCreation - A function that handles the speech-to-text conversion process.
 * - VoiceToTextNoteCreationInput - The input type for the voiceToTextNoteCreation function.
 * - VoiceToTextNoteCreationOutput - The return type for the voiceToTextNoteCreation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceToTextNoteCreationInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "Audio data as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    )
    .refine(dataUri => dataUri.startsWith('data:audio/'), {message: 'Audio data URI must start with data:audio/'}),
});
export type VoiceToTextNoteCreationInput = z.infer<
  typeof VoiceToTextNoteCreationInputSchema
>;

const VoiceToTextNoteCreationOutputSchema = z.object({
  transcribedText: z.string().describe('The transcribed text from the audio.'),
});
export type VoiceToTextNoteCreationOutput = z.infer<
  typeof VoiceToTextNoteCreationOutputSchema
>;

const transcribeAudioPrompt = ai.definePrompt({
  name: 'transcribeAudioPrompt',
  input: {schema: VoiceToTextNoteCreationInputSchema},
  output: {schema: VoiceToTextNoteCreationOutputSchema},
  prompt: `Transcribe the following audio into text. Provide only the transcribed text as output.

Audio: {{media url=audioDataUri}}`,
  config: {
    model: 'googleai/gemini-1.5-flash-latest', // Use a multi-modal model capable of handling audio input
  },
});

const voiceToTextNoteCreationFlow = ai.defineFlow(
  {
    name: 'voiceToTextNoteCreationFlow',
    inputSchema: VoiceToTextNoteCreationInputSchema,
    outputSchema: VoiceToTextNoteCreationOutputSchema,
  },
  async input => {
    const {output} = await transcribeAudioPrompt(input);
    if (!output) {
      throw new Error('Failed to transcribe audio: no output from prompt.');
    }
    return output;
  }
);

export async function voiceToTextNoteCreation(
  input: VoiceToTextNoteCreationInput
): Promise<VoiceToTextNoteCreationOutput> {
  return voiceToTextNoteCreationFlow(input);
}
