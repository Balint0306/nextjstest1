
'use server';

/**
 * @fileOverview Generates character ideas using AI.
 *
 * - generateCharacterIdea - A function that generates character ideas.
 */

import { ai } from '@/ai/genkit';
import { GenerateCharacterIdeaInputSchema, GenerateCharacterIdeaOutputSchema, type GenerateCharacterIdeaInput, type GenerateCharacterIdeaOutput } from '@/ai/schemas';

export async function generateCharacterIdea(input: GenerateCharacterIdeaInput): Promise<GenerateCharacterIdeaOutput> {
  return generateCharacterIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCharacterIdeaPrompt',
  input: { schema: GenerateCharacterIdeaInputSchema },
  output: { schema: GenerateCharacterIdeaOutputSchema },
  prompt: `Kreatív karaktergenerátor vagy írók számára. Hozz létre egy részletes karakterprofilt a megadott műfaj és kulcsszavak alapján. Tartalmazzon nevet, fizikai leírást, személyiségjegyeket és egy lebilincselő háttértörténetet. A válaszodat magyarul add meg.

Műfaj: {{{genre}}}
Kulcsszavak: {{{keywords}}}

Karakterprofil:`,
});

const generateCharacterIdeaFlow = ai.defineFlow(
  {
    name: 'generateCharacterIdeaFlow',
    inputSchema: GenerateCharacterIdeaInputSchema,
    outputSchema: GenerateCharacterIdeaOutputSchema,
  },
  async input => {
    const { output } = await prompt(input, {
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
