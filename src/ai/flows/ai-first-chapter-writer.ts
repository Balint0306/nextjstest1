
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
  prompt: `Szakértő regényíró vagy. Írj egy lebilincselő és jól felépített első fejezetet egy új regényhez a megadott részletek alapján. Biztosítsd, hogy a fejezet megalapozza a világot, bemutassa a kulcsszereplőket, és felvezesse a kezdeti konfliktust vagy a cselekményt beindító eseményt. A válaszodat magyarul add meg.

Műfaj: {{{genre}}}

Cselekmény összefoglaló:
{{{plotSummary}}}

Karakterprofilok:
{{{characterProfiles}}}

Első fejezet:`,
});

const writeFirstChapterFlow = ai.defineFlow(
  {
    name: 'writeFirstChapterFlow',
    inputSchema: WriteFirstChapterInputSchema,
    outputSchema: WriteFirstChapterOutputSchema,
  },
  async input => {
    const { output } = await prompt(input, {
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
