
'use server';

/**
 * @fileOverview Generates story ideas using AI to help overcome writer's block.
 *
 * - suggestStoryIdeas - A function that generates story ideas.
 */

import {ai} from '@/ai/genkit';
import { SuggestStoryIdeasInputSchema, SuggestStoryIdeasOutputSchema, type SuggestStoryIdeasInput, type SuggestStoryIdeasOutput } from '@/ai/schemas';


export async function suggestStoryIdeas(input: SuggestStoryIdeasInput): Promise<SuggestStoryIdeasOutput> {
  return suggestStoryIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestStoryIdeasPrompt',
  input: {schema: SuggestStoryIdeasInputSchema},
  output: {schema: SuggestStoryIdeasOutputSchema},
  prompt: `You are a creative story idea generator. Generate a story idea based on the provided genre and keywords.

Genre: {{{genre}}}
Keywords: {{{keywords}}}

Story Idea:`,
});

const suggestStoryIdeasFlow = ai.defineFlow(
  {
    name: 'suggestStoryIdeasFlow',
    inputSchema: SuggestStoryIdeasInputSchema,
    outputSchema: SuggestStoryIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
