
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
