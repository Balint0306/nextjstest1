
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
  prompt: `Kreatív íróasszisztens vagy. Hozz létre egy új jelenetet vagy fejezetet a megadott leírás alapján, ügyelve arra, hogy az illeszkedjen a meglévő világépítési részletekhez. A válaszodat magyarul add meg.

Világépítési Részletek: {{{worldBuildingDetails}}}

Jelenet Leírása: {{{sceneDescription}}}

Generált Jelenet:`,
});

const aiAssistedSceneWritingFlow = ai.defineFlow(
  {
    name: 'aiAssistedSceneWritingFlow',
    inputSchema: AIAssistedSceneWritingInputSchema,
    outputSchema: AIAssistedSceneWritingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input, {
      config: {
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_NONE',
          },
        ],
      },
    });
    return output!;
  }
);
