'use server';

/**
 * @fileOverview Generates story ideas using AI to help overcome writer's block.
 *
 * - suggestStoryIdeas - A function that generates story ideas.
 * - SuggestStoryIdeasInput - The input type for the suggestStoryIdeas function.
 * - SuggestStoryIdeasOutput - The return type for the suggestStoryIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestStoryIdeasInputSchema = z.object({
  genre: z.string().describe('The genre of the story.'),
  keywords: z.string().describe('Keywords to inspire the story idea.'),
});
export type SuggestStoryIdeasInput = z.infer<typeof SuggestStoryIdeasInputSchema>;

const SuggestStoryIdeasOutputSchema = z.object({
  storyIdea: z.string().describe('A creative story idea.'),
});
export type SuggestStoryIdeasOutput = z.infer<typeof SuggestStoryIdeasOutputSchema>;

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
