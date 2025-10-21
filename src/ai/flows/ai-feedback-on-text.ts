
'use server';

/**
 * @fileOverview Provides AI-driven feedback on writing style, pacing, and overall quality.
 *
 * - getAiFeedback - A function that handles the process of providing AI feedback on text.
 */

import {ai} from '@/ai/genkit';
import { AiFeedbackOnTextInputSchema, AiFeedbackOnTextOutputSchema, type AiFeedbackOnTextInput, type AiFeedbackOnTextOutput } from '@/ai/schemas';

export async function getAiFeedback(input: AiFeedbackOnTextInput): Promise<AiFeedbackOnTextOutput> {
  return aiFeedbackOnTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFeedbackOnTextPrompt',
  input: {schema: AiFeedbackOnTextInputSchema},
  output: {schema: AiFeedbackOnTextOutputSchema},
  prompt: `Mesterséges intelligencia alapú íróasszisztens vagy, aki visszajelzést ad a megadott szöveg írásstílusáról, tempójáról és általános minőségéről. Kérlek, adj konstruktív visszajelzést a szöveg javítása érdekében. A válaszodat magyarul add meg.\n\nSzöveg: {{{text}}}`,
});

const aiFeedbackOnTextFlow = ai.defineFlow(
  {
    name: 'aiFeedbackOnTextFlow',
    inputSchema: AiFeedbackOnTextInputSchema,
    outputSchema: AiFeedbackOnTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input, {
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
