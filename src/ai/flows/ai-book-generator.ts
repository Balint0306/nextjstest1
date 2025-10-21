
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
  prompt: `Te egy mesterséges intelligencia író vagy, aki komplett könyveket képes létrehozni egyetlen részletes prompt alapján. A felhasználó megad egy ötletet, amely tartalmazza a műfajt, a cselekmény fő pontjait, a karakter archetípusokat és a kívánt hangulatot.

A feladatod, hogy ez alapján generálj egy teljes könyvet, címmel és fejezetekre bontott tartalommal. Minden fejezetnek legyen címe és kidolgozott tartalma. Törekedj a koherens történetvezetésre, a karakterek fejlődésére és a lebilincselő stílusra. A válaszodat magyarul add meg.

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
    const {output} = await prompt(input);
    return output!;
  }
);
