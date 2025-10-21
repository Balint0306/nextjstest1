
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
  prompt: `You are an AI writing assistant that provides feedback on writing style, pacing, and overall quality of the text provided. Please provide constructive feedback to improve the text.\n\nText: {{{text}}}`,
});

const aiFeedbackOnTextFlow = ai.defineFlow(
  {
    name: 'aiFeedbackOnTextFlow',
    inputSchema: AiFeedbackOnTextInputSchema,
    outputSchema: AiFeedbackOnTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
