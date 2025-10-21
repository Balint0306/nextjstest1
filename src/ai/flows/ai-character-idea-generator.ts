
'use server';

/**
 * @fileOverview Generates character ideas using AI.
 *
 * - generateCharacterIdea - A function that generates character ideas.
 * - GenerateCharacterIdeaInput - The input type for the generateCharacterIdea function.
 * - GenerateCharacterIdeaOutput - The return type for the generateCharacterIdea function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GenerateCharacterIdeaInputSchema = z.object({
  genre: z.string().describe('The genre of the story.'),
  keywords: z.string().describe('Keywords to inspire the character idea (e.g., "reluctant hero", "wise mentor").'),
});
export type GenerateCharacterIdeaInput = z.infer<typeof GenerateCharacterIdeaInputSchema>;

export const GenerateCharacterIdeaOutputSchema = z.object({
  characterIdea: z.string().describe('A detailed character idea, including name, traits, and backstory.'),
});
export type GenerateCharacterIdeaOutput = z.infer<typeof GenerateCharacterIdeaOutputSchema>;

export async function generateCharacterIdea(input: GenerateCharacterIdeaInput): Promise<GenerateCharacterIdeaOutput> {
  return generateCharacterIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCharacterIdeaPrompt',
  input: { schema: GenerateCharacterIdeaInputSchema },
  output: { schema: GenerateCharacterIdeaOutputSchema },
  prompt: `You are a creative character generator for writers. Create a detailed character profile based on the provided genre and keywords. Include a name, physical description, personality traits, and a compelling backstory.

Genre: {{{genre}}}
Keywords: {{{keywords}}}

Character Profile:`,
});

const generateCharacterIdeaFlow = ai.defineFlow(
  {
    name: 'generateCharacterIdeaFlow',
    inputSchema: GenerateCharacterIdeaInputSchema,
    outputSchema: GenerateCharacterIdeaOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
