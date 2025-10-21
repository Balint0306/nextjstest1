'use server';

/**
 * @fileOverview AI-assisted scene writing flow.
 *
 * - aiAssistedSceneWriting - A function that generates new scenes or chapters using AI, incorporating existing world-building details.
 * - AIAssistedSceneWritingInput - The input type for the aiAssistedSceneWriting function.
 * - AIAssistedSceneWritingOutput - The return type for the aiAssistedSceneWriting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIAssistedSceneWritingInputSchema = z.object({
  worldBuildingDetails: z
    .string()
    .describe('Existing world-building details to maintain coherence.'),
  sceneDescription: z.string().describe('Description of the scene to generate.'),
});
export type AIAssistedSceneWritingInput = z.infer<typeof AIAssistedSceneWritingInputSchema>;

const AIAssistedSceneWritingOutputSchema = z.object({
  generatedScene: z.string().describe('The generated scene or chapter text.'),
});
export type AIAssistedSceneWritingOutput = z.infer<typeof AIAssistedSceneWritingOutputSchema>;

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

Generated Scene:`, //Crucially, the prompt MUST be formatted using Handlebars syntax. Do not use Jinja, Django templates, or any other templating language.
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
