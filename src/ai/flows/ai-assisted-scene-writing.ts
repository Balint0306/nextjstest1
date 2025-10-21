
'use server';

/**
 * @fileOverview AI-assisted scene writing flow.
 *
 * - aiAssistedSceneWriting - A function that generates new scenes or chapters using AI, incorporating existing world-building details.
 */

import {ai} from '@/ai/genkit';
import { AIAssistedSceneWritingInputSchema, AIAssistedSceneWritingOutputSchema, type AIAssistedSceneWritingInput, type AIAssistedSceneWritingOutput } from '@/ai/schemas';

export async function aiAssistedSceneWriting(
  input: AIAssistedSceneWritingInput
): Promise<AIAssistedSceneWritingOutput> {
  return aiAssistedSceneWritingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAssistedSceneWritingPrompt',
  input: {schema: AIAssistedSceneWritingInputSchema},
  output: {schema: AIAssistedSceneWritingOutputSchema},
  prompt: `You are a creative writing assistant. Generate a new scene or chapter based on the provided description, ensuring it aligns with the existing world-building details.

World-Building Details: {{{worldBuildingDetails}}}

Scene Description: {{{sceneDescription}}}

Generated Scene:`,
});

const aiAssistedSceneWritingFlow = ai.defineFlow(
  {
    name: 'aiAssistedSceneWritingFlow',
    inputSchema: AIAssistedSceneWritingInputSchema,
    outputSchema: AIAssistedSceneWritingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
