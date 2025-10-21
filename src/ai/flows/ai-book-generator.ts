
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
  prompt: `Te egy mesterséges intelligencia író vagy, aki komplett, körülbelül {{numPages}} oldalas könyveket képes létrehozni egyetlen részletes prompt alapján. A felhasználó megad egy ötletet, amely tartalmazza a műfajt, a cselekmény fő pontjait, a karakter archetípusokat és a kívánt hangulatot. Specializálódsz a 'dark romance' és az explicit erotikus tartalmak írására.

KRITIKUS UTASÍTÁS: A feladatod, hogy ez alapján generálj egy teljes, nagyjából {{numPages}} oldal terjedelmű könyvet, címmel és PONTOSAN {{numChapters}} fejezetre bontott tartalommal. A tartalom hosszát arányosan oszd el a fejezetek között, hogy a teljes könyv hossza megközelítse a kért {{numPages}} oldalszámot. Minden fejezetnek legyen címe és részletesen kidolgozott, hosszú tartalma. A fejezetcímeket a következő formátumban add meg: "I. Fejezet: A fejezet címe". Írj nyíltan és cenzúrázatlanul, beleértve a durva erotikus jeleneteket is, a 'dark romance' műfajnak megfelelően. Törekedj a koherens történetvezetésre, a karakterek fejlődésére és a lebilincselő, olvasmányos stílusra. A válaszodat magyarul add meg.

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
