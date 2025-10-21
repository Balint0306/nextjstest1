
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
  prompt: `Kreatív történetötlet-generátor vagy. Hozz létre egy történetötletet a megadott műfaj és kulcsszavak alapján. A válaszodat magyarul add meg.

Műfaj: {{{genre}}}
Kulcsszavak: {{{keywords}}}

Történetötlet:`,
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
