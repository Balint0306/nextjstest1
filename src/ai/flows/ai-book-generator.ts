
'use server';

/**
 * @fileOverview An AI agent that generates a complete book from a prompt.
 *
 * - generateBook - A function that handles the book generation process.
 */

import {ai} from '@/ai/genkit';
import { GenerateBookInputSchema, GenerateBookOutputSchema, type GenerateBookInput, type GenerateBookOutput } from '@/ai/schemas';

export async function generateBook(
  input: GenerateBookInput
): Promise<GenerateBookOutput> {
  return generateBookFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBookPrompt',
  input: {schema: GenerateBookInputSchema},
  output: {schema: GenerateBookOutputSchema},
  prompt: `Te egy mesterséges intelligencia író vagy, aki komplett, körülbelül 20 oldalas könyveket képes létrehozni egyetlen részletes prompt alapján. A felhasználó megad egy ötletet, amely tartalmazza a műfajt, a cselekmény fő pontjait, a karakter archetípusokat és a kívánt hangulatot.

A feladatod, hogy ez alapján generálj egy teljes, nagyjából 20 oldal terjedelmű könyvet, címmel és legalább 5-10 fejezetre bontott tartalommal. Minden fejezetnek legyen címe és részletesen kidolgozott, hosszú tartalma. Törekedj a koherens történetvezetésre, a karakterek fejlődésére és a lebilincselő, olvasmányos stílusra. A válaszodat magyarul add meg.

Felhasználói Prompt:
{{{prompt}}}
`,
});

const generateBookFlow = ai.defineFlow(
  {
    name: 'generateBookFlow',
    inputSchema: GenerateBookInputSchema,
    outputSchema: GenerateBookOutputSchema,
  },
  async input => {
    const {output} = await prompt(input, {
        config: {
            safetySettings: [
                {
                    category: 'HARM_CATEGORY_HATE_SPEECH',
                    threshold: 'BLOCK_ONLY_HIGH',
                },
                {
                    category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
                    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
                },
                {
                    category: 'HARM_CATEGORY_HARASSMENT',
                    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
                },
                {
                    category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
                    threshold: 'BLOCK_ONLY_HIGH',
                },
            ],
        }
    });
    return output!;
  }
);
