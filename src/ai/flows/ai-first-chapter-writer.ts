
'use server';

/**
 * @fileOverview AI-powered first chapter writer for a novel.
 *
 * - writeFirstChapter - A function that generates the first chapter of a novel.
 * - WriteFirstChapterInput - The input type for the writeFirstChapter function.
 * - WriteFirstChapterOutput - The return type for the writeFirstChapter function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const WriteFirstChapterInputSchema = z.object({
  genre: z.string().describe('The genre of the novel.'),
  plotSummary: z.string().describe('A summary of the novel\'s plot.'),
  characterProfiles: z.string().describe('Profiles of the main characters.'),
});
export type WriteFirstChapterInput = z.infer<typeof WriteFirstChapterInputSchema>;

export const WriteFirstChapterOutputSchema = z.object({
  firstChapter: z.string().describe('The generated first chapter of the novel.'),
});
export type WriteFirstChapterOutput = z.infer<typeof WriteFirstChapterOutputSchema>;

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
