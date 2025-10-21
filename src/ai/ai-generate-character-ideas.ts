
'use server';

/**
 * @fileOverview An AI agent that generates detailed character ideas, including traits and backstories.
 *
 * - generateCharacterIdeas - A function that handles the character idea generation process.
 * - GenerateCharacterIdeasInput - The input type for the generateCharacterIdeas function.
 * - GenerateCharacterIdeasOutput - The return type for the generateCharacterIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCharacterIdeasInputSchema = z.object({
  genre: z.string().describe('A történet műfaja.'),
  numCharacters: z.number().describe('A generálandó karakterötletek száma.'),
});
export type GenerateCharacterIdeasInput = z.infer<typeof GenerateCharacterIdeasInputSchema>;

const GenerateCharacterIdeasOutputSchema = z.object({
  characters: z.array(
    z.object({
      name: z.string().describe('A karakter neve.'),
      traits: z.string().describe('A karakter tulajdonságainak leírása.'),
      backstory: z.string().describe('A karakter háttértörténetének leírása.'),
    })
  ).describe('Karakterötletek tömbje.'),
});
export type GenerateCharacterIdeasOutput = z.infer<typeof GenerateCharacterIdeasOutputSchema>;

export async function generateCharacterIdeas(input: GenerateCharacterIdeasInput): Promise<GenerateCharacterIdeasOutput> {
  return generateCharacterIdeasFlow(input);
}

const generateCharacterIdeasPrompt = ai.definePrompt({
  name: 'generateCharacterIdeasPrompt',
  input: {schema: GenerateCharacterIdeasInputSchema},
  output: {schema: GenerateCharacterIdeasOutputSchema},
  prompt: `Kreatív íróasszisztens vagy, aki karakterek létrehozására specializálódott történetekhez.

  Generálj {{numCharacters}} karakterötletet egy {{genre}} műfajú történethez. Minden karakternél add meg a nevüket, a tulajdonságaik leírását és a háttértörténetüket.

  Győződj meg róla, hogy minden karakter egyedi és jól kidolgozott.

  Az eredményeket a következő JSON formátumban add vissza, magyarul:
  {{outputFormat schema=GenerateCharacterIdeasOutputSchema}}
  `,
});

const generateCharacterIdeasFlow = ai.defineFlow(
  {
    name: 'generateCharacterIdeasFlow',
    inputSchema: GenerateCharacterIdeasInputSchema,
    outputSchema: GenerateCharacterIdeasOutputSchema,
  },
  async input => {
    const {output} = await generateCharacterIdeasPrompt(input, {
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
