
'use server';

/**
 * @fileOverview AI-powered first chapter writer for a novel.
 *
 * - writeFirstChapter - A function that generates the first chapter of a novel.
 */

import { ai } from '@/ai/genkit';
import { WriteFirstChapterInputSchema, WriteFirstChapterOutputSchema, type WriteFirstChapterInput, type WriteFirstChapterOutput } from '@/ai/schemas';


export async function writeFirstChapter(input: WriteFirstChapterInput): Promise<WriteFirstChapterOutput> {
  return writeFirstChapterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'writeFirstChapterPrompt',
  input: { schema: WriteFirstChapterInputSchema },
  output: { schema: WriteFirstChapterOutputSchema },
  prompt: `You are an expert novelist. Write a compelling and well-formulated first chapter for a new novel based on the provided details. Ensure the chapter establishes the world, introduces key characters, and sets up the initial conflict or inciting incident.

Genre: {{{genre}}}

Plot Summary:
{{{plotSummary}}}

Character Profiles:
{{{characterProfiles}}}

First Chapter:`,
});

const writeFirstChapterFlow = ai.defineFlow(
  {
    name: 'writeFirstChapterFlow',
    inputSchema: WriteFirstChapterInputSchema,
    outputSchema: WriteFirstChapterOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
