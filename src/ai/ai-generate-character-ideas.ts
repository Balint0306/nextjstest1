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
  genre: z.string().describe('The genre of the story.'),
  numCharacters: z.number().describe('The number of character ideas to generate.'),
});
export type GenerateCharacterIdeasInput = z.infer<typeof GenerateCharacterIdeasInputSchema>;

const GenerateCharacterIdeasOutputSchema = z.object({
  characters: z.array(
    z.object({
      name: z.string().describe('The name of the character.'),
      traits: z.string().describe('A description of the character traits.'),
      backstory: z.string().describe('A description of the character backstory.'),
    })
  ).describe('An array of character ideas.'),
});
export type GenerateCharacterIdeasOutput = z.infer<typeof GenerateCharacterIdeasOutputSchema>;

export async function generateCharacterIdeas(input: GenerateCharacterIdeasInput): Promise<GenerateCharacterIdeasOutput> {
  return generateCharacterIdeasFlow(input);
}

const generateCharacterIdeasPrompt = ai.definePrompt({
  name: 'generateCharacterIdeasPrompt',
  input: {schema: GenerateCharacterIdeasInputSchema},
  output: {schema: GenerateCharacterIdeasOutputSchema},
  prompt: `You are a creative writing assistant who specializes in creating characters for stories.

  Generate {{numCharacters}} character ideas for a story in the {{genre}} genre.  For each character, include their name, a description of their traits, and a description of their backstory.

  Ensure each character is unique and well-developed.

  Return the results in the following JSON format:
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
    const {output} = await generateCharacterIdeasPrompt(input);
    return output!;
  }
);
